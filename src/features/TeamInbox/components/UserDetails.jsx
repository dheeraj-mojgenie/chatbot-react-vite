import React from 'react';
import copy from 'copy-to-clipboard';

import UserImage from '../../../common/layout/components/UserImage';

function UserDetails({ selectedSession }) {
  const copyToClipboard = (data) => {
    copy(data);
  };

  return (
    <div className="card box-grey card p-4 bg-white border-0 shadow-3 mb-3 rounded">
      <div className="d-flex flex-column align-items-center mb-4 text-center">
        <div className="ps-3 w-100">
          <div className="d-flex flex-column align-items-center gap-3">
            <div className="d-flex flex-column">
              <div className="card-round">
                <div className="card-round">
                  <UserImage imgHeight="12" imgWidth="12" />
                </div>
              </div>
            </div>
            <div>
              <span className="card-name fs-14px d-block fw-500 text-primary">
                {selectedSession?.attributes?.contact_id}
              </span>
              <span className="text-gray-medium fs-12px d-block mt-2">
                <a
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <i className="me-1">
                    <img src="/assets/location.svg" alt="" />
                  </i>
                </a>
                Location
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex align-items-center my-3">
        <i className="me-2">
          <img src="/assets/mail.svg" alt="" />
        </i>
        <a
          href="/#"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          NOT AVAILABLE
        </a>
      </div>
      <div className="d-flex align-items-center">
        <i className="me-2">
          <img src="/assets/call.svg" alt="" />
        </i>
        <a
          href="/#"
          onClick={(e) => {
            e.preventDefault();
          }}
          className="text-primary fw-500"
        >
          NOT AVAILABLE
        </a>
      </div>
      <div className="box-grey-footer bg-white rounded d-flex align-items-center p-3 mt-3">
        <span>
          <label className="text-secondary">Identifier:</label>{' '}
          {selectedSession?.attributes?.contact_id}
        </span>
        <a
          href="/#"
          onClick={(e) => {
            e.preventDefault();
            copyToClipboard(selectedSession?.attributes?.contact_id);
          }}
          className="ms-auto copy-button copy-identifier"
        >
          <img src="/assets/duplicate.svg" alt="" />
        </a>
      </div>
    </div>
  );
}

export default UserDetails;
