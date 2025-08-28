import React, { useEffect, useState } from 'react';
import SearchWithBorder from '../../Common/SearchWithBorder';
import Pagination from '../../Common/Pagination';
import FilterCollapseContent from './FilterCollapseContent';
import PublishedInvoiceTableArchived from './PublishedInvoiceTableArchived';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';
import DropdownMenu from '../../Common/DropdownMenu';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import { PublishedInvoicesList } from '../../../../../common/api-collection/PublishedInvoices';

function ArchivedInvoice({
  setActivePage,
  searchTermUpdates,
  setSearchTermUpdates,
  setFilterUpdates,
  handleArchivedUnarchived,
  handleDownloadInvoices,
  selectedAll,
  setSelectAll,
  bulkSelectedIds,
  handleBulkSelectedIds,
  handleBulkExport,
  refreshKey,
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
    {
      id: 'unarchive',
      label: 'Unarchive',
      action: 'unarchive',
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
      case 'unarchive':
        handleArchivedUnarchived();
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
        await PublishedInvoicesList(searchTermUpdates?.archived, page, true)?.then((response) => {
          setPaginatedData({
            data: response?.data || {},
            includedList: response?.includedList || [],
            links: response?.links || {},
            meta: response?.meta || {},
            isLoading: false,
          });
        });
      } catch (error) {
        setPaginatedData((prev) => ({ ...prev, isLoading: false }));
      }
    };

    fetchData();
  }, [page, refreshKey, searchTermUpdates?.archived]);

  return (
    <>
      <div className="d-flex flex-md-row flex-column align-items-md-center justify-content-between mb-3 gap-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <a
              href="#/"
              className="boxed-icon"
              style={{ marginRight: '0px' }}
              onClick={(e) => {
                e.preventDefault();
                setActivePage('published-invoice');
              }}
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </a>
            <span>Archived Invoices</span>
          </h4>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div>
            <button
              type="button"
              className="filter__collapse__button"
              onClick={(e) => {
                e.preventDefault();
                setFilterOpen((pre) => !pre);
              }}
            >
              <img src="/assets/black-filter.svg" alt="" />
            </button>
          </div>
          <div>
            <SearchWithBorder
              placeholderText="Search"
              value={searchTermUpdates?.archived}
              onChange={(e) => {
                setSearchTermUpdates({ ...searchTermUpdates, archived: e.target.value });
              }}
              clearBtn={() => setSearchTermUpdates({ ...searchTermUpdates, archived: '' })}
            />
          </div>
          <DropdownMenu
            items={menuItems}
            onItemClick={handleItemClick}
            triggerClass="button__white button__equal__width"
            bulkSelectedIds={bulkSelectedIds}
          />
        </div>
      </div>
      <FilterCollapseContent
        type="archived-invoice"
        show={filterOpen}
        onClose={() => setFilterOpen(false)}
        setFilterUpdates={setFilterUpdates}
      />
      <div className="mt-3">
        <PublishedInvoiceTableArchived
          handleArchivedUnarchived={handleArchivedUnarchived}
          handleDownloadInvoices={handleDownloadInvoices}
          selectedAll={selectedAll}
          setSelectAll={setSelectAll}
          bulkSelectedIds={bulkSelectedIds}
          handleBulkSelectedIds={handleBulkSelectedIds}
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

export default ArchivedInvoice;
