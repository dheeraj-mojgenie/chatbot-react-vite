import React, { useState, useEffect, useRef } from 'react';
import { FaCaretUp } from 'react-icons/fa';

function AccountInformations({ dashboardFilter, isLoading }) {
  const isFirstRender = useRef(true);
  const [dashboardData, setDashboardData] = useState({});

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (dashboardFilter && dashboardFilter.label) {
      const newData = {};
      setDashboardData(newData);
    }
  }, [dashboardFilter]);

  return (
    <div className="col-lg-8">
      <div className="row">
        <div className="col-md-4 mt-3 mt-lg-0">
          <div className="bg-white p-3 d-flex flex-column rounded justify-content-center align-items-center shadow-1 border live-box">
            <p className="m-0 fs-13px text-secondary mb-3">Avg. Revenue Per Subscriber</p>
            <h4 className="fs-22px fw-normal mb-2">
              {isLoading ? '...' : dashboardData?.avgRevenuePerSubscriber || '_'}
            </h4>
          </div>
        </div>
        <div className="col-md-4 mt-3 mt-lg-0">
          <div className="bg-white p-3 rounded shadow-1 border live-box">
            <p className="text-center mb-2">Transactions</p>
            <div className="transactions d-flex align-items-center justify-content-center gap-3">
              <div className="transaction-item">
                <span className="d-block fs-18px fw-medium text-black">
                  {isLoading ? '...' : dashboardData?.transactions?.completed || '_'}
                </span>
                <small className="fs-12px">Completed</small>
              </div>
              <div className="divider" />
              <div className="transaction-item text-center">
                <span className="d-block fs-18px fw-medium text-black">
                  {isLoading ? '...' : dashboardData?.transactions?.failed || '_'}
                </span>
                <small className="fs-12px">Failed</small>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4 mt-3 mt-lg-0">
          <div className="bg-white p-3 rounded shadow-1 border live-box">
            <p className="text-center mb-2">Subscribers</p>
            <div className="transactions d-flex align-items-center justify-content-center gap-3">
              <div className="transaction-item">
                <span className="d-block fs-18px fw-medium text-black">
                  {isLoading ? '...' : dashboardData?.subscribers?.active || '_'}
                </span>
                <small className="fs-12px">Active</small>
              </div>
              <div className="divider" />
              <div className="transaction-item text-center">
                <span className="d-block fs-18px fw-medium text-black">
                  {isLoading ? '...' : dashboardData?.subscribers?.inactive || '_'}
                </span>
                <small className="fs-12px">Inactive</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-3">
        <div className="col-md-4 mt-3 mt-lg-0">
          <div className="bg-white p-3 rounded shadow-1 border collection-box">
            <div className="d-flex flex-column align-items-center text-center">
              <div className="d-flex align-items-center">
                <FaCaretUp className="arrow-up me-2" style={{ color: '#0FA779' }} />
                <span className="fw-normal fs-22px">
                  {isLoading ? '...' : dashboardData?.netCollections?.current || '_'}
                </span>
              </div>
              <p className="text-muted fs-13px text-secondary mb-3">Net Collections</p>
              <div className="d-flex justify-content-center w-100">
                <div className="px-3">
                  <p className="fw-medium text-black fs-18px mb-0">
                    {isLoading ? '...' : dashboardData?.netCollections?.current || '_'}
                  </p>
                  <p className="text-muted small fs-12px">This Month</p>
                </div>
                <div className="border-end" />
                <div className="px-3">
                  <p className="fw-medium text-black fs-18px mb-0">
                    {isLoading ? '...' : dashboardData?.netCollections?.last || '_'}
                  </p>
                  <p className="text-muted small fs-12px">Last Month</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4 mt-3 mt-lg-0">
          <div className="bg-white p-3 rounded shadow-1 border collection-box">
            <div className="d-flex flex-column align-items-center text-center">
              <div className="d-flex align-items-center">
                <FaCaretUp className="arrow-up me-2" style={{ color: '#0FA779' }} />
                <span className="fw-normal fs-22px">
                  {isLoading ? '...' : dashboardData?.accountInfo?.percentage || '_'}
                </span>
              </div>
              <p className="text-muted fs-13px text-secondary mb-3">Account Information</p>
              <div className="d-flex justify-content-center w-100">
                <div className="px-3">
                  <p className="fw-medium text-black fs-18px mb-0">
                    {isLoading ? '...' : dashboardData?.accountInfo?.paidToVendors || '_'}
                  </p>
                  <p className="text-muted small fs-12px">Paid to Vendors</p>
                </div>
                <div className="border-end" />
                <div className="px-3">
                  <p className="fw-medium text-black fs-18px mb-0">
                    {isLoading ? '...' : dashboardData?.accountInfo?.revenueGained || '_'}
                  </p>
                  <p className="text-muted small fs-12px">Revenue Gained</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4 mt-3 mt-lg-0">
          <div className="bg-white p-3 rounded shadow-1 border collection-box">
            <div className="d-flex flex-column align-items-center text-center">
              <div className="d-flex align-items-center">
                <FaCaretUp className="arrow-up me-2" style={{ color: '#0FA779' }} />
                <span className="fw-normal fs-22px">
                  {isLoading ? '...' : dashboardData?.earnedRevenue?.total || '_'}
                </span>
              </div>
              <p className="text-muted fs-13px text-secondary mb-3">Earned Revenue</p>
              <div className="d-flex justify-content-center w-100">
                <div className="px-3">
                  <p className="fw-medium text-black fs-18px mb-0">
                    {isLoading ? '...' : dashboardData?.earnedRevenue?.current || '_'}
                  </p>
                  <p className="text-muted small fs-12px">This Month</p>
                </div>
                <div className="border-end" />
                <div className="px-3">
                  <p className="fw-medium text-black fs-18px mb-0">
                    {isLoading ? '...' : dashboardData?.earnedRevenue?.last || '_'}
                  </p>
                  <p className="text-muted small fs-12px">Last Month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccountInformations;
