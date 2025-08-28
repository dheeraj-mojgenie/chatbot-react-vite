import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../Common/SearchWithBorder';
import DropdownMenu from '../../Common/DropdownMenu';
import Pagination from '../../Common/Pagination';
import FilterCollapseContent from './FilterCollapseContent';
import PublishedInvoiceTable from './PublishedInvoiceTable';
import { formatToINRCurrency } from '../../Common/utils';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import { PublishedInvoicesList } from '../../../../../common/api-collection/PublishedInvoices';

const InvoicesTopbarData = { totalCount: 0, totalPrice: 0, purchase: 0, usage: 0 };

function PublishedInvoice({
  setShowModal,
  setActivePage,
  selectedAll,
  setSelectAll,
  bulkSelectedIds,
  handleBulkSelectedIds,
  searchTermUpdates,
  setSearchTermUpdates,
  handleBulkExport,
  setFilterUpdates,
  handleArchivedUnarchived,
  handleResendInvoices,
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

  const handleExport = (type) => {
    handleBulkExport(type);
    document.querySelectorAll('.dropdown-menu').forEach((menu) => {
      menu.classList.remove('show');
    });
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
    {
      id: 'resend',
      label: 'Resend Invoice',
      action: 'resend',
    },
    {
      id: 'archive',
      label: 'Archive Invoice',
      action: 'archive',
    },
  ];

  const handleItemClick = (item) => {
    switch (item.action) {
      case 'export-pdf':
        handleExport('pdf');
        break;
      case 'export-excel':
        handleExport('excel');
        break;
      case 'export-csv':
        handleExport('csv');
        break;
      case 'resend':
        handleResendInvoices();
        break;
      case 'archive':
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
        await PublishedInvoicesList(searchTermUpdates?.published, page, false)?.then((response) => {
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
  }, [page, refreshKey, searchTermUpdates?.published]);

  return (
    <>
      <div className="d-flex flex-sm-row flex-column align-items-sm-center justify-content-sm-between mb-3 gap-sm-0 gap-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link
              to="/gsoft-admin/invoice-and-payments-mobile-sidebar"
              className="boxed-icon d-lg-none"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="back" />
            </Link>
            <span>Published Invoices</span>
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
              value={searchTermUpdates?.published || ''}
              onChange={(e) => {
                setSearchTermUpdates({ ...searchTermUpdates, published: e.target.value });
              }}
              clearBtn={() => setSearchTermUpdates({ ...searchTermUpdates, published: '' })}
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
        type="published-invoice"
        show={filterOpen}
        onClose={() => setFilterOpen(false)}
        setFilterUpdates={setFilterUpdates}
      />
      <div
        className="d-flex align-items-center justify-content-between flex-wrap px-3 py-2 rounded-2"
        style={{ backgroundColor: '#E9F1FE', minHeight: '45.45px' }}
      >
        <div>
          <p className="m-0 fs-13px">
            Total Published Invoices -{' '}
            <span className="fw-500">{InvoicesTopbarData?.totalCount}</span> (
            {formatToINRCurrency(InvoicesTopbarData?.totalPrice)})<span className="mx-3">|</span>
            Purchase - <span className="fw-500">{InvoicesTopbarData?.purchase}</span>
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
              setActivePage('archived-invoice');
            }}
          >
            <img src="/gsoft-admin-invoice-and-payment/archive-icon.svg" alt="" /> Archived Invoices
          </button>
        </div>
      </div>
      <div className="mt-3">
        <PublishedInvoiceTable
          setShowModal={setShowModal}
          selectedAll={selectedAll}
          setSelectAll={setSelectAll}
          bulkSelectedIds={bulkSelectedIds}
          handleBulkSelectedIds={handleBulkSelectedIds}
          handleResendInvoices={handleResendInvoices}
          handleArchivedUnarchived={handleArchivedUnarchived}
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

export default PublishedInvoice;
