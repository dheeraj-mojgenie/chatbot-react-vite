import React from 'react';
import { useNavigate } from 'react-router-dom';

function KycVerifySubHeader() {
  const navigate = useNavigate();
  return (
    <div className="rounded border shadow-1 bg-white" style={{ padding: '15px' }}>
      <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap">
        <div className="d-flex align-items-center gap-3">
          <div>
            <a
              href="/comm-admin-centre/tenant#kyc-approval"
              className="boxed-icon-grey"
              onClick={(e) => {
                e.preventDefault();
                navigate(-1);
              }}
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </a>
          </div>
          <div>
            <span
              className="rounded d-inline-block d-flex align-items-center justify-content-center"
              style={{ width: '45px', height: '45px', backgroundColor: '#EBF1FF' }}
            >
              <img src="/tenant/building.svg" alt="" />
            </span>
          </div>
          <div>
            <h4 className="fs-15px fw-500 mb-2">Starstruck Solutions</h4>
            <p className="fs-13px text-secondary m-0 color-blue-active">
              001-000131 <span className="text-secondary">|</span> United States{' '}
              <span className="text-secondary">|</span> info@starstruck.com{' '}
              <span className="text-secondary">|</span> +1 6673487634
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default KycVerifySubHeader;
