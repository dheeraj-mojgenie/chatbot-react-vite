import React, { useEffect, useState } from 'react';
import Selectbox from '../../Common/Selectbox';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';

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

function RecentTransaction({ dashboardFilter, isLoading }) {
  const [dateFilter, setDateFilter] = useState(DATE_RANGE_OPTIONS[0]);
  const [vendorFilter, setVendorFilter] = useState(VENDOR_OPTIONS[0]);
  const [tenantFilter, setTenantFilter] = useState(TENANT_OPTIONS[0]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (dashboardFilter && dashboardFilter.label) {
      const newData = [];
      setTransactions(newData);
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

  return (
    <div className="col-lg-4 mt-3">
      <div className="rounded shadow-1 border p-4 bg-white h-100">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h4 className="fs-14px m-0 fw-500">Recent Transaction{getDateRangeDisplay()}</h4>
          </div>
          <div className="dropdown">
            <button
              type="button"
              className="blue-icon filter-btn"
              id="transactionFilter"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <img src="/gsoft-admin-invoice-and-payment/filter.svg" alt="Filter" />
            </button>
            <ul className="dropdown-menu p-2" aria-labelledby="transactionFilter">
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
        {!isLoading && (
          <div
            className="mt-4"
            style={{ minHeight: '300px', maxHeight: '300px', overflowY: 'scroll' }}
          >
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Tenant</th>
                    <th>Amount</th>
                    <th>Invoice No.</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions &&
                    transactions?.map((item, index) => (
                      <tr key={index}>
                        <td>
                          <span
                            className={`badge-btn px-3 py-1 ${
                              item.status === 'Done' ? 'bg-green-btn' : 'bg-danger-btn'
                            }`}
                            style={{ color: '#333', fontSize: '12px', borderRadius: '5px' }}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>
                          <a href="#/" className="text-blue-active text-decoration-none">
                            {item.tenant}
                          </a>
                        </td>
                        <td className="fw-normal">{item.amount}</td>
                        <td>
                          <a href="#/" className="text-blue-active text-decoration-none">
                            {item.invoice}
                          </a>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {transactions?.length === 0 && (
                <div className="badge-btn px-3 py-1">
                  <p className="text-center">No transactions found</p>
                </div>
              )}
            </div>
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

export default RecentTransaction;
