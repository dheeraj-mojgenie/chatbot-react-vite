import React, { useState, useEffect } from 'react';
import Chart from 'react-apexcharts';
import Selectbox from '../../Common/Selectbox';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import { mergeApexChartsConfig } from '../../../../../common/utils/apexChartsConfig';

const VENDOR_OPTIONS = [
  { id: 1, label: 'All vendors' },
  { id: 2, label: 'Vendor A' },
  { id: 3, label: 'Vendor B' },
  { id: 4, label: 'Vendor C' },
];

const TENANT_OPTIONS = [
  { id: 1, label: 'All Tenants' },
  { id: 2, label: 'Tenant A' },
  { id: 3, label: 'Tenant B' },
  { id: 4, label: 'Tenant C' },
];

const DATE_RANGE_OPTIONS = [
  { id: 1, label: 'Today' },
  { id: 2, label: 'Yesterday' },
  { id: 3, label: 'This Week' },
  { id: 4, label: 'Last Week' },
  { id: 5, label: 'This Month' },
  { id: 6, label: 'Last Month' },
  { id: 7, label: 'Custom' },
];

function CallsSuccessRate({ dashboardFilter, isLoading }) {
  const [dateFilter, setDateFilter] = useState(DATE_RANGE_OPTIONS[0]);
  const [vendorFilter, setVendorFilter] = useState(VENDOR_OPTIONS[0]);
  const [tenantFilter, setTenantFilter] = useState(TENANT_OPTIONS[0]);

  const [chartData, setChartData] = useState({
    categories: ['0'],
    data: [0],
  });

  useEffect(() => {
    if (dashboardFilter && dashboardFilter.label) {
      const newData = {
        categories: ['0'],
        data: [0],
      };
      setChartData(newData);
    }
  }, [dashboardFilter, dateFilter, vendorFilter, tenantFilter]);

  const handleFilterChange = (filterType, selectedOption) => {
    switch (filterType) {
      case 'date':
        setDateFilter((prev) => ({
          ...selectedOption,
          fromDate: prev.fromDate || selectedOption.fromDate,
          toDate: prev.toDate || selectedOption.toDate,
        }));
        break;
      case 'vendor':
        setVendorFilter(VENDOR_OPTIONS[selectedOption.id]);
        break;
      case 'tenant':
        setTenantFilter(TENANT_OPTIONS[selectedOption.id]);
        break;
      default:
        break;
    }
  };

  const getDateRangeDisplay = () => {
    if (dateFilter.label === 'Custom' && dashboardFilter.fromDate && dashboardFilter.toDate) {
      return ` (${dashboardFilter.fromDate} to ${dashboardFilter.toDate})`;
    }
    return '';
  };

  const baseChartOptions = {
    chart: {
      type: 'line',
      height: 350,
      toolbar: { show: false },
      animations: {
        enabled: false,
      },
    },
    colors: ['#28a745'],
    stroke: {
      curve: 'straight',
      width: 2,
      colors: ['#28a745'],
    },
    markers: {
      size: 5,
      colors: ['#28a745'],
      strokeColors: '#fff',
      strokeWidth: 2,
    },
    yaxis: {
      title: { text: 'Success Rate (%)' },
      labels: {
        style: { fontSize: '12px', fontWeight: 'normal', color: '#333' },
      },
      min: 0,
      max: 120,
    },
    legend: {
      position: 'bottom',
      fontSize: '12px',
      labels: { colors: '#000' },
      showForSingleSeries: true,
    },
    grid: {
      show: true,
      borderColor: '#ddd',
      yaxis: { lines: { show: true } },
    },
    dataLabels: { enabled: false },
  };

  const chartOptions = mergeApexChartsConfig({
    ...baseChartOptions,
    xaxis: {
      ...baseChartOptions.xaxis,
      categories: chartData.categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
  });

  const chartSeries = [
    {
      name: 'Call Success Rate',
      data: chartData.data,
    },
  ];

  return (
    <div className="col-lg-6 mt-3 mt-lg-0">
      <div className="bg-white rounded shadow-1 border p-4">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h4 className="fs-14px m-0 fw-500">Calls Success Rate{getDateRangeDisplay()}</h4>
          </div>
          <div className="d-flex align-items-center gap-3">
            <div>
              <div className="dropdown">
                <button
                  type="button"
                  className="blue-icon filter-btn"
                  id="callSuccessFilter"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img src="/gsoft-admin-invoice-and-payment/filter.svg" alt="Filter" />
                </button>
                <ul className="dropdown-menu p-2" aria-labelledby="callSuccessFilter">
                  <li className="mb-1">
                    <Selectbox
                      options={DATE_RANGE_OPTIONS}
                      selected={dateFilter}
                      onSelect={(selectedOption) => handleFilterChange('date', selectedOption)}
                    />
                  </li>
                  <li className="mb-1">
                    <Selectbox
                      options={VENDOR_OPTIONS}
                      selected={vendorFilter}
                      onSelect={(selectedOption) => handleFilterChange('vendor', selectedOption)}
                    />
                  </li>
                  <li className="mb-1">
                    <Selectbox
                      options={TENANT_OPTIONS}
                      selected={tenantFilter}
                      onSelect={(selectedOption) => handleFilterChange('tenant', selectedOption)}
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {!isLoading && (
          <div className="container mt-4">
            <Chart
              options={chartOptions}
              series={chartSeries}
              type="line"
              height={300}
              key={`chart-${dateFilter.label}`}
            />
          </div>
        )}
        {isLoading && (
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: '300px' }}
          >
            <SpinningLoader />
          </div>
        )}
      </div>
    </div>
  );
}

export default CallsSuccessRate;
