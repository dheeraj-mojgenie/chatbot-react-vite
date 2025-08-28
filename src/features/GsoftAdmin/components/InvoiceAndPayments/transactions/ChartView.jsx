/* eslint-disable indent */
import React from 'react';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/filter-collapse-content.scss';

import TransactionStatusChart from './TransactionStatusChart';
import { formatToINRCurrency } from '../../Common/utils';

function ChartView({ id, paymentStatus }) {
  // Provide a safe fallback to prevent runtime errors
  const fallback = {
    completedPersentage: 0,
    failedPersentage: 0,
    completedCount: 0,
    completedPrice: 0,
    failedCount: 0,
    failedPayments: 0,
  };

  const data = { ...fallback, ...paymentStatus };

  return (
    <div className="collapse mb-3 shadow-1 border rounded-2 p-4" id={id}>
      <div className="d-flex flex-column">
        <p className="text-primary fs-14px fw-medium mb-1">Payment Status</p>
        <div className="d-flex align-items-center gap-3">
          <p className="text-primary fs-13px fw-400 mb-0">
            Completed Payments - <span className="fw-500">{data.completedCount}</span> (
            {formatToINRCurrency(data.completedPrice)})
          </p>
          <span>|</span>
          <p className="text-primary fs-13px fw-400 mb-0">
            Failed Payments - <span className="fw-500">{data.failedCount}</span> (
            {formatToINRCurrency(data.failedPayments)})
          </p>
        </div>
      </div>

      <div className="d-flex justify-content-center align-items-center mt-3">
        <TransactionStatusChart paymentStatus={data} />
      </div>
    </div>
  );
}

export default ChartView;
