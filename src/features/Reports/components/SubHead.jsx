import React from 'react';
import { Tooltip } from 'react-tooltip';

import 'react-tooltip/dist/react-tooltip.css';
import '../../../styles/scss/components/subhead.scss';
import { useNavigate } from 'react-router-dom';

function SubHead({
  title = '',
  cardViewType = '',
  setCardViewType,
  handleApplyFilter,
  isFilterApplied,
  isViewExpandedType,
}) {
  const navigate = useNavigate();

  return (
    <div className="subhead-outer">
      <div
        className="analytic__filter__box rounded-top bg-white shadow-3 filter-box p-3 py-3 d-flex align-items-center align-items-sm-start align-items-lg-center justify-content-between flex-wrap flex-sm-nowrap"
        style={{ margin: 0, backgroundColor: 'green' }}
      >
        <a
          href="/analytics-dashboard#call-reports"
          className="d-flex gap-3 align-items-center align-items-top"
          onClick={(e) => {
            e.preventDefault();
            navigate(-1);
          }}
        >
          <div>
            <span className="sunhead-back-arrow ">
              <span>
                <img src="/campaign/back-small-arrow.svg" alt="" />
              </span>
            </span>
          </div>

          <div className="d-flex align-items-center gap-4 gap-sm-2 gap-md-3">
            <div className="d-flex align-items-center gap-3 gap-sm-2 gap-md-3 flow-renamed-text">
              <div className="d-flex flex-column flex-sm-row">
                <h5 className="fs-15px text-primary fs-14px m-0 fw-500">{title}</h5>
              </div>
            </div>
          </div>
        </a>
        <div className="d-flex align-items-center gap-3 subhead-right justify-content-sm-end gap-sm-2 gap-md-3 ">
          <ul className="switcher h-5 w-10 d-flex align-items-center justify-content-between rounded-2  bg-cyan-blue">
            <li className={cardViewType === 'graph-view' ? 'active' : ''}>
              <button
                type="button"
                style={{ border: 'none' }}
                className="d-block h-5 w-5 text-center rounded-2"
                disabled={isViewExpandedType === 'table-view'}
                onClick={(e) => {
                  e.preventDefault();
                  setCardViewType('graph-view');
                }}
                data-bs-toggle="tooltip"
                data-bs-title="Graph View"
                data-bs-placement="top"
                data-tooltip-id="tooltip-graph-view"
              >
                <img src="/analytics__images/graph-view.svg" alt="" />
              </button>
              <Tooltip
                id="tooltip-graph-view"
                content="Graph View"
                place="top"
                style={{ zIndex: '9999' }}
              />
            </li>
            <li className={cardViewType === 'table-view' ? 'active' : ''}>
              <button
                type="button"
                style={{ border: 'none' }}
                className="d-block h-5 w-5 text-center rounded-2"
                disabled={isViewExpandedType === 'graph-view'}
                onClick={(e) => {
                  e.preventDefault();
                  setCardViewType('table-view');
                }}
                data-bs-toggle="tooltip"
                data-bs-title="Table View"
                data-bs-placement="top"
                data-tooltip-id="tooltip-table-view"
              >
                <img src="/analytics__images/listing-view.svg" alt="" />
              </button>
              <Tooltip
                id="tooltip-table-view"
                content="Table View"
                place="top"
                style={{ zIndex: '9999' }}
              />
            </li>
          </ul>

          <div className="vr" />

          <div id="analyticFilter">
            <span
              className={`analytics-btn analytics-btn-filter filter__card__icons ${
                isFilterApplied.state ? 'active' : ''
              }`}
              data-bs-toggle="tooltip"
              data-bs-title="Filter"
              data-bs-placement="top"
              data-tooltip-id="tooltip-table-filter"
              onClick={handleApplyFilter}
            >
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <img src="/analytics__images/filter-analytics.svg" alt="" />
              </a>
            </span>
            <Tooltip
              id="tooltip-table-filter"
              content="Filter"
              place="top"
              style={{ zIndex: '9999' }}
            />
          </div>
          <div id="analyticsCardSettings">
            <span
              className="analytics-btn analytics-btn-card filter__card__icons"
              data-bs-toggle="tooltip"
              data-bs-title="Configuration"
              data-bs-placement="top"
              data-tooltip-id="tooltip-table-configuration"
            >
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <img src="/analytics__images/analytics-edit.svg" alt="" />
              </a>
              <Tooltip
                id="tooltip-table-configuration"
                content="Configuration"
                place="top"
                style={{ zIndex: '9999' }}
              />
            </span>
          </div>
          <div className="vr" />
          <div>
            <span
              className="analytics-btn"
              data-bs-toggle="tooltip"
              data-bs-title="Options"
              data-bs-placement="top"
              data-tooltip-id="tooltip-table-options"
            >
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <img src="/analytics__images/3-dots.svg" alt="" />
              </a>
              <Tooltip
                id="tooltip-table-options"
                content="Options"
                place="top"
                style={{ zIndex: '9999' }}
              />
            </span>
          </div>
          <a
            href="/#"
            data-bs-toggle="tooltip"
            data-bs-title="Help"
            onClick={(e) => {
              e.preventDefault();
            }}
            data-tooltip-id="tooltip-table-help"
          >
            <img src="/analytics__images/info-black.svg" alt="" />
          </a>
          <Tooltip id="tooltip-table-help" content="Help" place="top" style={{ zIndex: '9999' }} />
        </div>
      </div>
    </div>
  );
}

export default SubHead;
