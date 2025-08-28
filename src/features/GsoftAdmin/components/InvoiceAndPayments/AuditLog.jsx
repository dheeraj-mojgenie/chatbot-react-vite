/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../Common/SearchWithBorder';
import Pagination from '../Common/Pagination';
import FilterCollapseContentAudit from './auditLog/FilterCollapseContentAudit';
import AuditLogTable from './auditLog/AuditLogTable';
import PaymentInfoModal from './auditLog/PaymentInfoModal';
import DropdownMenu from '../Common/DropdownMenu';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function AuditLog({ setToastAction }) {
  const [page, setPage] = useState(1);
  const [paginatedData, setPaginatedData] = useState({
    data: [],
    includedList: [],
    links: {},
    meta: {},
    isLoading: false,
  });
  const [searchTermUpdates, setSearchTermUpdates] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterUpdates, setFilterUpdates] = useState({
    startDate: '',
    endDate: '',
    type: '',
  });

  const handleBulkExport = (type) => {
    setToastAction({
      isVisible: true,
      type: 'success',
      message: `You have successfully export all ${type} `,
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
      <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-sm-between mb-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link
              to="/gsoft-admin/invoice-and-payments-mobile-sidebar"
              className="boxed-icon d-lg-none"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="back" />
            </Link>
            <span>Audit Log</span>
          </h4>
        </div>
        <div className="d-flex align-items-center gap-3 mt-md-0 mt-3">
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
              value={searchTermUpdates}
              onChange={(e) => {
                setSearchTermUpdates(e.target.value);
              }}
              clearBtn={() => setSearchTermUpdates('')}
            />
          </div>
          <DropdownMenu
            items={menuItems}
            onItemClick={handleItemClick}
            triggerClass="button__white button__equal__width"
          />
        </div>
      </div>
      <FilterCollapseContentAudit
        type="audit-log"
        show={filterOpen}
        onClose={() => setFilterOpen(false)}
        setFilterUpdates={setFilterUpdates}
      />

      <div className="mt-3">
        <AuditLogTable data={paginatedData?.data} isLoading={paginatedData?.isLoading} />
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
      <PaymentInfoModal />
    </>
  );
}

export default AuditLog;
