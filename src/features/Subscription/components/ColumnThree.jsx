import React from 'react';

function ColumnThree({ planData }) {
  const getPlanTotal = () => {
    const planRental = parseFloat(planData?.monthlyRent || 0);
    const planCredit = parseFloat(planData?.credit || 0);
    return (planRental + planCredit).toString();
  };

  return (
    <div>
      <h4 className="fs-14px fw-500 mb-2">Billing Frequency (Monthly)</h4>
      <p className="fs-13px text-secondary mb-1">
        Plan Rental per Month -{' '}
        <span className="fw-500 text-primary">₹{planData?.monthlyRent || 0}</span>
      </p>
      <p className="fs-13px text-secondary m-0">
        Plan Credit - <span className="fw-500 text-primary">₹{planData?.credit || 0}</span>
      </p>
      <div className="p-3 rounded mt-4 mb-4" style={{ backgroundColor: '#FCF2D6' }}>
        <div className="d-flex align-items-center justify-content-between">
          <span className="fs-13px">Plan Total per Month</span>
          <span className="fs-16px fw-500">₹{getPlanTotal() || 0}</span>
        </div>
      </div>
      <h4 className="fs-13px text-secondary fw-normal mb-2">Remarks</h4>
      <p className="fs-13px m-0">{planData?.remark || '___'}</p>
    </div>
  );
}

export default ColumnThree;
