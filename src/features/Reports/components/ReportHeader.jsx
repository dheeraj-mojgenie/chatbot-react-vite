/* eslint-disable indent */
import React from 'react';

function ReportHeader({
  id = '',
  type = '',
  title = '',
  setShow,
  chartType = '',
  onChartExpanded,
  onUpdateChartType,
  colors,
}) {
  const chartTypes = [
    {
      id: 1,
      type: 'bar',
      label: 'Bar',
      image: '/analytics__images/bar.svg',
    },
    {
      id: 2,
      type: 'line',
      label: 'Line',
      image: '/analytics__images/pie.svg',
    },
  ];

  function getChartTypes(metric) {
    const colorMap = {
      'Average wait time': 'avg',
      'Avg wait time': 'avg',
    };
    return colorMap[metric] || 'normal';
  }

  return (
    <div className="d-flex align-items-center justify-content-between mb-3">
      <div className="d-flex align-items-center gap-2">
        <span className="fs-14px fw-500 text-capitalize">{title}</span>
      </div>
      <div className="d-flex gap-2 justify-content-between">
        <div
          className="graph-action-btn expand__action__button cursor-pointer"
          onClick={() => {
            onChartExpanded({ chartType: type });
          }}
        >
          <a
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <img src="/analytics__images/expand.svg" alt="" />
          </a>
        </div>

        <div className="dropdown">
          <a
            href="/#"
            role="button"
            className="graph-action-btn"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <img src="/analytics__images/3-dots.svg" alt="" />
          </a>
          <ul className="dropdown-menu  dropdown-menu-group p-1">
            {chartType !== 'tab' && (
              <li className="dropend graph__dropend dropdown-graph-sub view-data-in">
                <a
                  href="/#"
                  className="nav-link dropdown-toggle dropdown-toggle-chart py-2 px-3"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  View data in
                </a>
                <ul className="dropdown-menu dropdown-graph-sub-menu view-data-sub">
                  {chartTypes?.map((chart) => (
                    <li
                      key={chart.id}
                      onClick={() => {
                        onUpdateChartType({
                          id,
                          type: chart.type,
                          chartDetails: { ...chart, colors },
                        });
                      }}
                    >
                      <a
                        key={chart.id}
                        className="dropdown-item py-2 px-3"
                        style={
                          type === chart.type
                            ? {
                                backgroundColor: 'rgb(235, 239, 255)',
                                color: 'rgb(100, 93, 246)',
                                borderRadius: '6px',
                              }
                            : {}
                        }
                        href="/#"
                        id="count"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        <img src={chart.image} alt="" /> {chart.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            )}
            <li className="dropend filter-toggle">
              <a
                className="nav-link py-2 px-3 dropdown-item"
                id="basic__filter__trigger"
                href="/#"
                role="button"
                onClick={(e) => e.preventDefault()}
              >
                View filter
              </a>
            </li>
            {chartType !== 'tab' && (
              <li>
                <a
                  className="dropdown-item py-2 px-3"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({
                      type: 'under-lying-data-modal',
                      isVisible: true,
                      id,
                      title,
                      tableType: getChartTypes(title),
                    });
                  }}
                >
                  Underlying data
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ReportHeader;
