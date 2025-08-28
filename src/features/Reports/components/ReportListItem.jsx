import React from 'react';
import { Link } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import '../../../styles/scss/pages/analytics-dashboard/call-report-list-item.scss';
import useStore from '../store';

function ReportListItem({
  id = '',
  image = '',
  url = '',
  title = '',
  updatedOn = '',
  handleExport,
  handleSelectAction,
  isFavorite = false,
  isExportDisabled = false,
  handleUpdateFavorites,
  pageType,
  setShowPrintPreview,
}) {
  const { setIsPrint, setShowPrintPageUrl } = useStore();

  return (
    <div className="call__report__list__item d-flex align-items-center justify-content-between p-3 rounded mb-2 shadow-6">
      <div className="d-flex align-items-center gap-3 call__report__list__item__inner">
        <div>
          <img src={image} alt="" />
        </div>
        <div className="call__report__list__item_title_wrap">
          <Link
            to={
              pageType === '#sms-reports'
                ? `/analytics-dashboard/sms/${url}`
                : `/analytics-dashboard/${url}`
            }
            className="text-primary fs-13px"
          >
            {title}
          </Link>
        </div>
      </div>
      <div className="call__report__list__item__inner">
        <span className="text-secondary">Updated on: </span>
        <span>{updatedOn}</span>
      </div>
      <div className="d-flex align-items-center gap-4 call__report__list__item__inner">
        <div
          className="star-container"
          data-tooltip-id="tooltip-add-to-favorites"
          onClick={() => {
            handleUpdateFavorites(!isFavorite, id);
          }}
        >
          <div className={`star ${isFavorite ? 'active' : ''}`} />
        </div>
        <div className="dropdown" data-bs-toggle="tooltip" data-bs-placement="top">
          <img
            className="cursor-pointer"
            src="/assets/three__dot.svg"
            alt=""
            id="call__report__dropdown__id"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            data-tooltip-id="tooltip-options"
          />
          <ul className="dropdown-menu p-2" style={{ width: '163px', backgroundColor: 'white' }}>
            <li
              className={`dropend dropdown-graph-sub view-data-in  ${
                isExportDisabled ? 'd-none' : ''
              }`}
            >
              <a
                className="nav-link dropdown-toggle dropdown-toggle-chart py-2 px-3"
                href="/#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                Export to
              </a>
              <ul
                className="dropdown-menu dropdown-graph-sub-menu view-data-sub"
                style={{ backgroundColor: 'white' }}
              >
                <li>
                  <span
                    className="dropdown-item py-2 px-3"
                    id="export__exel"
                    onClick={() => {
                      handleExport('excel');
                    }}
                  >
                    Excel
                  </span>
                </li>
                <li>
                  <span
                    className="dropdown-item py-2 px-3"
                    id="export__pdf"
                    onClick={() => {
                      handleExport('pdf');
                    }}
                  >
                    PDF
                  </span>
                </li>
                <li>
                  <span
                    className="dropdown-item py-2 px-3"
                    id="export__csv"
                    onClick={() => {
                      handleExport('csv');
                    }}
                  >
                    CSV
                  </span>
                </li>
              </ul>
            </li>

            <li>
              <span
                className="dropdown-item px-3 py-2 cursor-pointer"
                onClick={() => {
                  handleSelectAction('email-report');
                }}
              >
                Email report as PDF
              </span>
            </li>

            {/* <li className={isCustomiseReportDisabled ? 'd-none' : ''}>
              <Link
                className="dropdown-item px-3 py-2 cursor-pointer"
                to="/analytics-dashboard/edit-report/"
              >
                Customise Report
              </Link>
            </li> */}

            <li>
              <button
                type="button"
                className="dropdown-item px-3 py-2 cursor-pointer"
                onClick={() => {
                  setShowPrintPreview(true);
                  setIsPrint(true);
                  setShowPrintPageUrl(url);
                }}
              >
                Print
              </button>
            </li>
          </ul>
        </div>

        <Tooltip
          id="tooltip-options"
          content="options"
          place="top"
          style={{ borderRadius: '5px', height: '25px', display: 'flex', alignItems: 'center' }}
        />
        <Tooltip
          id="tooltip-add-to-favorites"
          content="Add to favorites"
          place="top"
          style={{ borderRadius: '5px', height: '25px', display: 'flex', alignItems: 'center' }}
        />
      </div>
    </div>
  );
}

export default ReportListItem;
