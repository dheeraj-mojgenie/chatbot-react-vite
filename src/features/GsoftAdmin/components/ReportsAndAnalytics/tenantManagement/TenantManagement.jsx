/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchWithBorder from '../../Common/SearchWithBorder';
import ReportListItem from '../components/ReportListItem';
import Pagination from '../../Common/Pagination';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/analytics-dashboard/call-report-list-item.scss';
import useStore from '../../../store';

export const ListData = [
  {
    type: 'charts_page',
    id: '0',
    attributes: {
      name: 'Tenant Summary',
      created_at: '2025-04-17T04:46:41.000000Z',
      updated_at: '2025-04-17T04:46:41.000000Z',
      url: '/gsoft-admin/reports/#tenant-summary',
      logo: 'call__report__icon__big__new.svg',
      is_favorite: true,
    },
  },
  {
    type: 'charts_page',
    id: '1',
    attributes: {
      name: 'Tenant Growth',
      created_at: '2025-04-17T04:46:41.000000Z',
      updated_at: '2025-04-17T04:46:41.000000Z',
      url: '/gsoft-admin/reports/#tenant-growth',
      logo: 'call__report__icon__big__new.svg',
      is_favorite: false,
    },
  },
  {
    type: 'charts_page',
    id: '2',
    attributes: {
      name: 'Resource Usage by Tenants',
      created_at: '2025-04-17T04:46:41.000000Z',
      updated_at: '2025-04-17T04:46:41.000000Z',
      url: '/gsoft-admin/reports/#tenant-resources',
      logo: 'call__report__icon__big__new.svg',
      is_favorite: false,
    },
  },
  {
    type: 'charts_page',
    id: '3',
    attributes: {
      name: 'Vendor Utilization by Tenants',
      created_at: '2025-04-17T04:46:41.000000Z',
      updated_at: '2025-04-17T04:46:41.000000Z',
      url: '/gsoft-admin/reports/#tenant-vendor-utilization',
      logo: 'call__report__icon__big__new.svg',
      is_favorite: false,
    },
  },
  {
    type: 'charts_page',
    id: '4',
    attributes: {
      name: 'Vendor Performance by Tenants',
      created_at: '2025-04-17T04:46:41.000000Z',
      updated_at: '2025-04-17T04:46:41.000000Z',
      url: '/gsoft-admin/reports/#tenant-vendor-performance',
      logo: 'call__report__icon__big__new.svg',
      is_favorite: false,
    },
  },
  {
    type: 'charts_page',
    id: '5',
    attributes: {
      name: 'Vendor Cost by Tenants',
      created_at: '2025-04-17T04:46:41.000000Z',
      updated_at: '2025-04-17T04:46:41.000000Z',
      url: '/gsoft-admin/reports/#tenant-vendor-cost',
      logo: 'call__report__icon__big__new.svg',
      is_favorite: false,
    },
  },
  {
    type: 'charts_page',
    id: '6',
    attributes: {
      name: 'Wallet Balance by tenants',
      created_at: '2025-04-17T04:46:41.000000Z',
      updated_at: '2025-04-17T04:46:41.000000Z',
      url: '/gsoft-admin/reports/#tenant-wallet',
      logo: 'call__report__icon__big__new.svg',
      is_favorite: false,
    },
  },
];

function TenantManagement({ setToastAction, onClose }) {
  const navigate = useNavigate();
  const { setIsListPrint, setIsPrint } = useStore();
  const [chartsList, setChartsList] = useState(ListData);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState();

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {}, [page]);

  const handleBulkExport = (type) => {
    setToastAction({
      isVisible: true,
      type: 'success',
      message: `You have successfully exported ${type}`,
    });
  };

  const handleEmailReportAsPdf = () => {
    setToastAction({
      isVisible: true,
      type: 'success',
      message: 'You have successfully emailed report as PDF',
    });
  };

  const handleDropDownItemClick = (item) => {
    switch (item.action) {
      case 'export_excel':
      case 'export_pdf':
      case 'export_csv':
        handleBulkExport(item.action);
        break;
      case 'email_pdf':
        handleEmailReportAsPdf();
        break;
      case 'print':
        navigate(item?.url);
        setIsListPrint({ isPrint: true });
        setIsPrint({ isPrint: true });
        break;
      default:
        break;
    }
  };

  const handleToggleFavorite = (reportId) => {
    setChartsList((prevData) =>
      prevData.map((report) => {
        if (report.id === reportId) {
          return {
            ...report,
            attributes: {
              ...report.attributes,
              is_favorite: !report.attributes.is_favorite,
            },
          };
        }
        return report;
      })
    );

    setToastAction({
      isVisible: true,
      type: 'success',
      message: 'Report favorite status updated',
    });
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  const filteredReports = chartsList?.filter((data) =>
    data.attributes.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <>
      <div className="analytics__main__header__wrap d-flex gap-3 gap-md-0 flex-column flex-md-row align-items-start align-items-md-center justify-content-between mb-3">
        <div onClick={onClose}>
          <h4 className="fs-14px fw-500 m-0" id="back-button">
            <img
              className="analytics__content__back__arrow me-3 d-lg-none cursor-pointer"
              src="/analytics__images/back__arrow.svg"
              alt=""
            />
            Tenant Management
          </h4>
        </div>
        <div className="analytics__main__header__input__wrap" style={{ marginTop: 0 }}>
          <div className="analytics__main__header__search__input" style={{ marginTop: 0 }}>
            <SearchWithBorder
              placeholderText="Search"
              value={searchTerm}
              onChange={handleSearchChange}
              clearBtn={handleSearch}
            />
          </div>
        </div>
      </div>

      <div>
        {filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <ReportListItem
              key={report.id}
              listLogoUrl={`/analytics__images/${report?.attributes?.logo}`}
              chartpageUrl={report?.attributes?.url}
              listName={report?.attributes?.name}
              updatedOn={report?.attributes?.updated_at}
              isFavorite={report?.attributes?.is_favorite}
              handleDropDownItemClick={handleDropDownItemClick}
              handleToggleFavorite={() => handleToggleFavorite(report.id)}
            />
          ))
        ) : (
          <NoMatchingRecords title="No matching tenant management reports found." />
        )}

        {filteredReports.length > 0 && (
          <div className="pagination__outer">
            <Pagination
              handlePagination={handlePaginationFunction}
              currentPage={1}
              totalPages={1}
              count={20}
              total={filteredReports.length}
            />
          </div>
        )}
      </div>
    </>
  );
}

export default TenantManagement;
