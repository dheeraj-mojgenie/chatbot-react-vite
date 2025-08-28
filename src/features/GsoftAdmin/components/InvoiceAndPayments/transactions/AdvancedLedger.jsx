import React, { useEffect, useState } from 'react';
import SearchWithBorder from '../../Common/SearchWithBorder';
import AdvancedLedgerTab from './AdvancedLedgerTab';
import FilterCollapseTransaction from './FilterCollapseTransaction';
import Pagination from '../../Common/Pagination';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';
import DropdownMenu from '../../Common/DropdownMenu';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';

function AdvancedLedger({
  setActivePage,
  setFilterUpdates,
  searchTerm,
  setSearchTerm,
  handleBulkExport,
  activeTab,
  setActiveTab,
  setShowModal,
  resetFilterToCurrentMonth,
}) {
  const [page, setPage] = useState(1);
  const [paginatedData, setPaginatedData] = useState({
    data: [],
    includedList: [],
    links: {},
    meta: {},
    isLoading: false,
  });

  const [filterOpen, setFilterOpen] = useState(false);

  const menuItems = [
    {
      id: 'export',
      label: 'Export',
      submenu: [
        { id: 'pdf', label: 'PDF', action: 'export-pdf' },
        { id: 'excel', label: 'Excel', action: 'export-excel' },
        { id: 'csv', label: 'CSV', action: 'export-csv' },
      ],
    },
  ];

  const handleItemClick = (item) => {
    switch (item.action) {
      case 'export-pdf':
        handleBulkExport('pdf');
        break;
      case 'export-excel':
        handleBulkExport('excel');
        break;
      case 'export-csv':
        handleBulkExport('csv');
        break;
      default:
        break;
    }
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setPaginatedData((prev) => ({ ...prev, isLoading: true }));
        const response = { data: [], includedList: [], meta: {} };
        setPaginatedData({
          data: response?.data || {},
          includedList: response?.includedList || [],
          links: response?.links || {},
          meta: response?.meta || {},
          isLoading: false,
        });
      } catch (error) {
        setPaginatedData((prev) => ({ ...prev, isLoading: false }));
      }
    };

    fetchData();
  }, [page]);

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <button
              type="button"
              className="boxed-icon"
              onClick={(e) => {
                e.preventDefault();
                setActivePage({ isVisible: true, type: 'transactions' });
              }}
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </button>
            <span>Advanced Ledger</span>
          </h4>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div>
            <button
              type="button"
              className="filter__collapse__button"
              onClick={() => setFilterOpen((pre) => !pre)}
            >
              <img src="/assets/black-filter.svg" alt="" />
            </button>
          </div>
          <div>
            <SearchWithBorder
              placeholderText="Search"
              value={searchTerm?.advancedledger}
              onChange={(e) => {
                setSearchTerm({ ...searchTerm, advancedledger: e.target.value });
              }}
              clearBtn={() => setSearchTerm({ ...searchTerm, advancedledger: '' })}
            />
          </div>
          <div>
            <button
              type="button"
              className="button__black"
              onClick={(e) => {
                e.preventDefault();
                setShowModal({
                  isVisible: true,
                  type: 'adv-add-ledger-modal',
                });
              }}
            >
              Add Entry
            </button>
          </div>
          <DropdownMenu
            items={menuItems}
            onItemClick={handleItemClick}
            triggerClass="button__white button__equal__width"
          />
        </div>
      </div>
      <div>
        <FilterCollapseTransaction
          type="advanced-ledger"
          show={filterOpen}
          onClose={() => setFilterOpen(false)}
          setFilterUpdates={setFilterUpdates}
          resetFilterToCurrentMonth={resetFilterToCurrentMonth}
        />
      </div>
      <div className="mt-3">
        <AdvancedLedgerTab
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setActivePage={setActivePage}
          setShowModal={setShowModal}
          data={paginatedData?.data}
          isLoading={paginatedData?.isLoading}
        />
        {paginatedData?.isLoading && (
          <div
            style={{
              width: '100%',
              height: 'max-content',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '5rem',
            }}
          >
            <SpinningLoader />
          </div>
        )}
      </div>
      {!paginatedData?.isLoading && paginatedData.data?.length === 0 && (
        <NoMatchingRecords title="No Data" />
      )}
      <div className="mt-2">
        {!paginatedData?.isLoading && paginatedData?.meta?.pagination?.total > 0 && (
          <Pagination
            handlePagination={handlePaginationFunction}
            currentPage={paginatedData.meta?.pagination?.current_page}
            totalPages={paginatedData.meta?.pagination?.total_pages}
            count={paginatedData.meta?.pagination?.per_page}
          />
        )}
      </div>
    </>
  );
}

export default AdvancedLedger;
