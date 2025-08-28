import React from 'react';

function ReportHeaderExpand({ title = '', onChartMinimize }) {
  return (
    <div className="d-flex align-items-center justify-content-between mb-3">
      <div className="d-flex align-items-center gap-2">
        <span className="fs-14px fw-500   text-capitalize">{title}</span>
      </div>
      <div className="d-flex gap-3 justify-content-between" onClick={onChartMinimize}>
        <div className="graph-action-btn cursor-pointer">
          <a
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <img src="/analytics__images/expand-graph.svg" alt="" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default ReportHeaderExpand;
