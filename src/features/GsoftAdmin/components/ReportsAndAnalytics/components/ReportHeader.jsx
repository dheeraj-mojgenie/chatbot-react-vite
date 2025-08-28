import React from 'react';
import DropdownMenu from '../../Common/DropdownMenu';

function ReportHeader({
  chartId,
  onlyAllowCharts,
  activeChart,
  title,
  onExpand,
  handleDropDownItemClick,
}) {
  const isChartTypeDisabled = (chartType) => {
    if (!onlyAllowCharts || !Array.isArray(onlyAllowCharts)) {
      return false;
    }
    if (onlyAllowCharts.length === 0) {
      return true;
    }
    return !onlyAllowCharts.includes(chartType);
  };

  const dropdownItems = [
    {
      id: 'view_data_in',
      chartId,
      label: 'View data in',
      submenu: [
        {
          id: 'line',
          chartId,
          label: 'Line',
          action: 'line',
          icon: '/assets/noicon.svg',
          disabled: isChartTypeDisabled('line'),
        },
        {
          id: 'area',
          chartId,
          label: 'Area',
          action: 'area',
          icon: '/analytics__images/bar.svg',
          disabled: isChartTypeDisabled('area'),
        },
        {
          id: 'bar',
          chartId,
          label: 'Bar',
          action: 'bar',
          icon: '/assets/noicon.svg',
          disabled: isChartTypeDisabled('bar'),
        },
        {
          id: 'count',
          chartId,
          label: 'Count',
          action: 'count',
          icon: '/analytics__images/count.svg',
          disabled: isChartTypeDisabled('count'),
        },
        {
          id: 'pie',
          chartId,
          label: 'Pie',
          action: 'pie',
          icon: '/assets/noicon.svg',
          disabled: isChartTypeDisabled('pie'),
        },
        {
          id: 'donut',
          chartId,
          label: 'Donut',
          action: 'donut',
          icon: '/analytics__images/donut.svg',
          disabled: isChartTypeDisabled('donut'),
        },
        {
          id: 'heat_map',
          chartId,
          label: 'Heat map',
          action: 'heat_map',
          icon: '/analytics__images/heat.svg',
          disabled: isChartTypeDisabled('heat_map'),
        },
        {
          id: 'tabular',
          chartId,
          label: 'Tabular',
          action: 'tabular',
          icon: '/analytics__images/tabular.svg',
          disabled: isChartTypeDisabled('tabular'),
        },
      ],
    },
    {
      chartId,
      id: 'view_filter',
      label: 'View filter',
      action: 'view_filter',
    },
    {
      chartId,
      id: 'underlying_data',
      label: 'Underlying data',
      action: 'underlying_data',
    },
  ];

  return (
    <div className="d-flex align-items-center justify-content-between mb-3">
      <div className="d-flex align-items-center gap-2">
        <span className="fs-14px fw-500 text-capitalize">{title}</span>
      </div>
      <div className="d-flex gap-3 justify-content-between">
        <div
          className="graph-action-btn expand__action__button cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onExpand(chartId);
          }}
        >
          <a href="#/" onClick={(e) => e.preventDefault()}>
            <img src="/analytics__images/expand.svg" alt="" />
          </a>
        </div>
        <div className="graph-action-btn edit__action__button cursor-pointer d-none">
          <a href="#/">
            <img src="/analytics__images/edit__card.svg" alt="" />
          </a>
        </div>

        <DropdownMenu
          triggerIcon="/analytics__images/3-dots.svg"
          triggerClass="graph-action-btn"
          items={dropdownItems}
          activeId={activeChart}
          onItemClick={handleDropDownItemClick}
        />
      </div>
    </div>
  );
}

export default ReportHeader;
