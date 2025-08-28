import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmailHistory from './EmailHistory';

function CommonTopbarHeaderStrip({ url, title }) {
  const navigate = useNavigate();

  return (
    <>
      <div
        className="d-flex align-items-center gap-1 px-4 bg-white mb-3 justify-content-between position-relative"
        style={{
          marginLeft: '-16px',
          marginRight: '-16px',
          boxShadow: '0px 4px 3px 0px #00000008',
          borderTop: '1px solid #E1E3EE',
          paddingTop: '13px',
          paddingBottom: '12px',
          top: '-1px',
          zIndex: 9,
          minHeight: '45px',
        }}
      >
        <div className="d-flex align-items-center gap-1">
          <div
            role="button"
            className="left-widget d-none d-lg-flex align-items-center"
            onClick={(e) => {
              e.preventDefault();
              navigate(-1);
            }}
          >
            <a
              to={url}
              className="d-flex justify-content-center"
              onClick={(e) => e.preventDefault()}
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </a>
          </div>
          <div
            role="button"
            className="d-block d-lg-none"
            onClick={(e) => {
              e.preventDefault();
              navigate(-1);
            }}
          >
            <a
              href="#/"
              className="msg-temp-back d-flex justify-content-center"
              onClick={(e) => e.preventDefault()}
            >
              <img src="/assets/mobile-back.svg" alt="" />
            </a>
          </div>
          <h4 className="m-0 fw-500 fs-13px text-primary">{title}</h4>
        </div>
        <div className="d-flex align-items-center gap-5 d-none">
          <div className="d-flex gap-3 align-items-center">
            <p className="fs-13px text-primary mb-0 text-nowrap">Financial Year</p>
            <select
              className="form-select border-0"
              aria-label=""
              style={{ backgroundColor: '#E0F2F9' }}
              defaultValue="2024-2025"
            >
              <option value="2024-2025">2024-2025</option>
              <option value="1">2023-2024</option>
              <option value="2">2022-2023</option>
            </select>
          </div>
          <div className="d-flex align-items-center gap-4">
            <div className="">
              <a
                href="#/"
                data-bs-toggle="offcanvas"
                data-bs-target="#emailHistoryOffcanvas"
                className="blue-icon"
              >
                <img
                  data-bs-toggle="tooltip"
                  data-bs-title="Email History"
                  src="/gsoft-admin-invoice-and-payment/share.svg"
                  alt=""
                />
              </a>
            </div>
          </div>
        </div>
      </div>
      <EmailHistory />
    </>
  );
}

export default CommonTopbarHeaderStrip;
