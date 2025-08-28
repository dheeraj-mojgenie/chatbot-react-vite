import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../Common/SearchWithBorder';
import FilterCollapseTransaction from './FilterCollapseTransaction';
import ChartView from './ChartView';
import TransactionTable from './TransactionTable';
import Pagination from '../../Common/Pagination';
import { formatToINRCurrency } from '../../Common/utils';
import DropdownMenu from '../../Common/DropdownMenu';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';

const InvoicesTopbarData = { totalCount: 0, totalPrice: 0, purchase: 0, usage: 0 };

function Transactions({
  setActivePage,
  selectedAll,
  setSelectAll,
  bulkSelectedIds,
  handleBulkSelectedIds,
  searchTerm,
  setSearchTerm,
  setFilterUpdates,
  handleBulkExport,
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

  const paymentStatus = {
    completedPersentage: '500',
    failedPersentage: '100',
    completedCount: 0,
    completedPrice: 0,
    failedPayments: 0,
    failedCount: 0,
  };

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
      <div className="d-flex flex-md-row flex-column align-items-md-center justify-content-between mb-3 gap-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link
              to="/gsoft-admin/invoice-and-payments-mobile-sidebar"
              className="boxed-icon d-lg-none"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="back" />
            </Link>
            <span>Transactions</span>
          </h4>
        </div>
        <div className="d-flex align-items-center gap-3 flex-md-nowrap flex-wrap">
          <div className="d-flex align-items-center gap-3 w-100">
            <div>
              <button
                type="button"
                className="filter__collapse__button"
                data-bs-toggle="collapse"
                data-bs-target="#chartViewCollapse"
                aria-expanded="false"
                aria-controls="chartViewCollapse"
              >
                <img src="/gsoft-admin-invoice-and-payment/chart-icon.svg" alt="" />
              </button>
            </div>
            <div>
              <button
                type="button"
                className="filter__collapse__button"
                // data-bs-toggle="collapse"
                // data-bs-target="#filterCollapse"
                // aria-expanded="false"
                // aria-controls="filterCollapse"
                onClick={() => setFilterOpen((pre) => !pre)}
              >
                <img src="/assets/black-filter.svg" alt="" />
              </button>
            </div>
            <div className="w-100">
              <SearchWithBorder
                placeholderText="Search"
                value={searchTerm?.transactions}
                onChange={(e) => {
                  setSearchTerm({ ...searchTerm, transactions: e.target.value });
                }}
                clearBtn={() => setSearchTerm({ ...searchTerm, transactions: '' })}
              />
            </div>
          </div>
          <div className="d-flex align-items-center gap-3 w-100 header-add-fund-options">
            <div className="w-100">
              <a
                href="#/"
                className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  newCarrier d-block w-100 "
                style={{ whiteSpace: 'nowrap' }}
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal({
                    isVisible: true,
                    type: 'sequence-add-fund-modal',
                  });
                }}
              >
                Add Fund
              </a>
            </div>
            <DropdownMenu
              items={menuItems}
              onItemClick={handleItemClick}
              triggerClass="button__white button__equal__width"
            />
          </div>
        </div>
      </div>
      <FilterCollapseTransaction
        type="transactions"
        show={filterOpen}
        onClose={() => setFilterOpen(false)}
        setFilterUpdates={setFilterUpdates}
        resetFilterToCurrentMonth={resetFilterToCurrentMonth}
      />
      <div
        className="d-flex align-items-center justify-content-between flex-wrap px-3 py-2 rounded-2"
        style={{ backgroundColor: '#E9F1FE', minHeight: '45.45px' }}
      >
        <div>
          <p className="m-0 fs-13px">
            Total Amount Collected by Date -{' '}
            <span className="fw-500">{formatToINRCurrency(InvoicesTopbarData?.totalPrice)}</span>
            <span className="mx-3">|</span>Purchase -{' '}
            <span className="fw-500">{InvoicesTopbarData?.purchase}</span>
            <span className="mx-3">|</span>Usage -{' '}
            <span className="fw-500">{InvoicesTopbarData?.usage}</span>
          </p>
        </div>
        <div>
          <button
            type="button"
            className="d-flex fs-13px align-items-center gap-2 border-0 py-2 px-3 rounded-2 text-white archived-invoice-btn"
            style={{ backgroundColor: '#74AEFF' }}
            onClick={(e) => {
              e.preventDefault();
              setActivePage({ isVisible: true, type: 'advanced-ledger' });
            }}
          >
            <img src="/gsoft-admin-invoice-and-payment/advanced-icon.svg" alt="" /> Advanced
          </button>
        </div>
      </div>
      <div className="mt-3">
        <ChartView id="chartViewCollapse" paymentStatus={paymentStatus} />
      </div>
      <div className="mt-3">
        <TransactionTable
          selectedAll={selectedAll}
          setSelectAll={setSelectAll}
          bulkSelectedIds={bulkSelectedIds}
          handleBulkSelectedIds={handleBulkSelectedIds}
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

export default Transactions;
