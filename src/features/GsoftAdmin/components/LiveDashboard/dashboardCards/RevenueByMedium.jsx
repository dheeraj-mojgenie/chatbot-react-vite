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

function RevenueByMedium({ dashboardFilter, isLoading }) {
  const [dateFilter, setDateFilter] = useState(DATE_RANGE_OPTIONS[0]);
  const [vendorFilter, setVendorFilter] = useState(VENDOR_OPTIONS[0]);
  const [tenantFilter, setTenantFilter] = useState(TENANT_OPTIONS[0]);

  const [revenueData, setRevenueData] = useState({
    totalRevenue: 0,
    pendingAutoPay: 0,
    pendingWireTransfer: 0,
  });

  useEffect(() => {
    if (dashboardFilter && dashboardFilter.label) {
      const newData = {
        totalRevenue: 0,
        pendingAutoPay: 0,
        pendingWireTransfer: 0,
      };
      setRevenueData(newData);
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

  const chartOptions = mergeApexChartsConfig({
    chart: {
      type: 'donut',
    },
    labels: ['AutoPay', 'Wire transfer'],
    colors: ['#dff1e8', '#c0392b'],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: '80%',
          labels: {
            show: true,
            total: {
              show: true,
              label: '',
              formatter: () => `₹${revenueData.totalRevenue.toLocaleString()}`,
              style: {
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#000',
              },
            },
          },
        },
      },
    },
    fill: {
      opacity: 1,
    },
    states: {
      hover: {
        filter: {
          type: 'none',
        },
      },
    },
  });

  const chartSeries = [revenueData.pendingAutoPay, revenueData.pendingWireTransfer];

  return (
    <div className="col-lg-4 mt-3">
      <div className="bg-white rounded shadow-1 border p-4 h-100">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h4 className="fs-14px m-0 fw-500">Revenue by Medium{getDateRangeDisplay()}</h4>
          </div>
          <div className="d-flex align-items-center gap-3">
            <div className="dropdown">
              <button
                type="button"
                className="blue-icon filter-btn"
                id="revenueFilter"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img src="/gsoft-admin-invoice-and-payment/filter.svg" alt="Filter" />
              </button>
              <ul className="dropdown-menu p-2" aria-labelledby="revenueFilter">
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

        {!isLoading ? (
          <div className="mt-4">
            <div className="row">
              <div className="col-lg-12">
                <div className="row align-items-center mt-4">
                  <div className="col-md-6">
                    <Chart
                      options={chartOptions}
                      series={chartSeries}
                      type="donut"
                      height={220}
                      key={`revenue-chart-${dateFilter.label}`}
                    />
                  </div>
                  <div className="col-md-6">
                    <h5 className="fw-bold">
                      ₹
                      {(
                        revenueData.totalRevenue -
                        revenueData.pendingAutoPay -
                        revenueData.pendingWireTransfer
                      ).toLocaleString()}
                    </h5>
                    <p className="mb-2">Total Revenue</p>
                    <h6 className="fw-bold">
                      ₹{revenueData.pendingAutoPay.toLocaleString() || '_'}
                    </h6>
                    <p className="mb-2">Pending Via AutoPay</p>
                    <h6 className="fw-bold">
                      ₹{revenueData.pendingWireTransfer.toLocaleString() || '_'}
                    </h6>
                    <p>Pending Via Wire Transfer</p>
                  </div>
                  <div className="d-flex justify-content-center mt-3">
                    <div className="d-flex align-items-center me-3">
                      <span
                        className="me-2"
                        style={{
                          width: 10,
                          height: 10,
                          backgroundColor: '#dff1e8',
                          borderRadius: '50%',
                        }}
                      />
                      <span>AutoPay</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <span
                        className="me-2"
                        style={{
                          width: 10,
                          height: 10,
                          backgroundColor: '#c0392b',
                          borderRadius: '50%',
                        }}
                      />
                      <span>Wire transfer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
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

export default RevenueByMedium;
