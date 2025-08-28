/* eslint-disable react/destructuring-assignment */
import React from 'react';

function TenentAgentLisenceItem({ image, name, licenseNo, plan, licenseUsed }) {
  return (
    <div className="p-3 rounded border" style={{ boxShadow: '0px 2px 4px 0px #0000001F' }}>
      <div className="d-flex justify-content-between">
        <div className="d-flex gap-3 align-items-start">
          <div>
            <span>
              <img src={image} alt="" />
            </span>
          </div>
          <div>
            <h4 className="fs-13px fw-500 mb-1">{name}</h4>
            <p className="fs-13px mb-1 d-flex gap-2 mb-1">
              <span>{licenseNo}</span>
              <span className="text-secondary">Licences</span>
            </p>
            <p className="fs-13px d-flex gap-2 mb-0">
              <span className="text-secondary">Plan:</span>
              <span>{plan}</span>
            </p>
          </div>
        </div>
        <div>
          <div className="text-end">
            <span
              className="px-2 py-1 fs-12px d-inline-block rounded-3"
              style={{ backgroundColor: '#DDEDF9' }}
            >
              {licenseUsed} of {licenseNo}
            </span>
          </div>
          <p className="fs-13px text-secondary mb-0 mt-1">Licenses Used</p>
        </div>
      </div>
    </div>
  );
}

export default TenentAgentLisenceItem;
