import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SubscriptionSubhead() {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex align-items-center gap-1 py-12px px-4 bg-white mb-3"
      style={{
        marginLeft: '-16px',
        marginRight: '-16px',
        boxShadow: '0px 1px 4px 0px #0000001F',
        borderTop: '1px solid #E1E3EE',
      }}
    >
      <div
        role="button"
        className="left-widget d-none d-lg-flex align-items-center"
        onClick={(e) => {
          e.preventDefault();
          navigate('/settings');
        }}
      >
        <Link
          to="/settings"
          className="d-flex justify-content-center p-2"
          onClick={(e) => e.preventDefault()}
        >
          <img src="/assets/arrow-left-with-tail.svg" alt="" />
        </Link>
      </div>
      <div
        role="button"
        className="d-block d-lg-none"
        onClick={(e) => {
          e.preventDefault();
          navigate('/settings');
        }}
      >
        <Link
          to="/settings"
          className="msg-temp-back d-flex justify-content-center p-2"
          onClick={(e) => e.preventDefault()}
        >
          <img src="/assets/mobile-back.svg" alt="" />
        </Link>
      </div>
      <h4 className="m-0 fw-500 fs-15px text-primary">Subscriptions</h4>
    </div>
  );
}

export default SubscriptionSubhead;
