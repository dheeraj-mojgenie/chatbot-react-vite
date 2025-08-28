import React from 'react';
import { useNavigate } from 'react-router-dom';

function UnderlyingTopHeaderStrip({ url, title }) {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex align-items-center gap-1 py-12px px-4 bg-white justify-content-between mb-3"
      style={{
        marginLeft: '-16px',
        marginRight: '-16px',
        boxShadow: '0px 4px 3px 0px #00000008',
        borderTop: '1px solid #E1E3EE',
        position: 'relative',
        zIndex: '9',
        minHeight: '56.23px',
      }}
    >
      <div className="d-flex align-items-center gap-3">
        <div
          role="button"
          className="left-widget d-none d-lg-flex align-items-center"
          onClick={(e) => {
            e.preventDefault();
            navigate(-1);
          }}
        >
          <a
            href={url}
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
            href={url}
            className="msg-temp-back d-flex justify-content-center"
            onClick={(e) => e.preventDefault()}
          >
            <img src="/assets/mobile-back.svg" alt="" />
          </a>
        </div>
        <h4 className="m-0 fw-500 fs-13px text-primary">{title}</h4>
      </div>
    </div>
  );
}

export default UnderlyingTopHeaderStrip;
