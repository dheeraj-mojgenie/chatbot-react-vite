import React, { useEffect, useState } from 'react';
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

function CallFrequency({ dashboardFilter, isLoading }) {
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
    if (dateFilter.label === 'Custom' && dashboardFilter?.fromDate && dashboardFilter?.toDate) {
      return ` (${dashboardFilter?.fromDate} to ${dashboardFilter?.toDate})`;
    }
    return '';
  };

  const baseChartOptions = {
    chart: {
      type: 'area',
      height: 350,
      toolbar: { show: false },
      animations: {
        enabled: false,
      },
    },
    colors: ['#e74c3c'],
    fill: {
      colors: ['#fdebd0'],
      type: 'solid',
    },
    stroke: {
      curve: 'smooth',
      width: 2,
      colors: ['#e74c3c'],
    },
    yaxis: {
      title: { text: 'Number Of Calls' },
      labels: {
        style: { fontSize: '12px', fontWeight: 'normal', color: '#333' },
      },
      min: 0,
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
      xaxis: {
        lines: { show: false },
      },
      yaxis: {
        lines: { show: true },
      },
      strokeDashArray: 0,
    },
    dataLabels: { enabled: false },
  };

  const chartOptions = mergeApexChartsConfig({
    ...baseChartOptions,
    xaxis: {
      ...baseChartOptions.xaxis,
      categories: chartData.categories,
      axisBorder: {
        show: true,
        color: '#e74c3c',
        height: 2,
      },
      axisTicks: {
        show: true,
        color: '#e74c3c',
      },
    },
  });

  const chartSeries = [
    {
      name: 'Calls Performed',
      data: chartData.data,
    },
  ];

  return (
    <div className="col-lg-6">
      <div className="bg-white rounded shadow-1 border p-4">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h4 className="fs-14px m-0 fw-500">Call Frequency{getDateRangeDisplay()}</h4>
          </div>
          <div className="d-flex align-items-center gap-3">
            <div>
              <div className="dropdown">
                <button
                  type="button"
                  className="blue-icon filter-btn"
                  id="callFrequencyFilter"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img src="/gsoft-admin-invoice-and-payment/filter.svg" alt="Filter" />
                </button>
                <ul className="dropdown-menu p-2" aria-labelledby="callFrequencyFilter">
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
              type="area"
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

export default CallFrequency;
