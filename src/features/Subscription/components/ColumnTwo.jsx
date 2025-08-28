import React from 'react';
import moment from 'moment';

function ColumnTwo({ planData, countries }) {
  function getCountryNameById(id) {
    const country = countries.find((item) => item.id === String(id));
    return country ? country.attributes.name : 'Country not found';
  }

  return (
    <div>
      <div className="p-3 rounded mb-4" style={{ backgroundColor: '#DFF7FF', width: '90%' }}>
        <div className="d-flex gap-4 flex-wrap">
          <span className="fs-13px text-secondary">
            Agents - <span className="fw-medium text-primary">{planData?.agentCount || 0}</span>
          </span>
          <span className="fs-13px text-secondary">
            Virtual Numbers -{' '}
            <span className="fw-medium text-primary">{planData?.numberCount || 0}</span>
          </span>
        </div>
        {/* <div className="mt-2">
          <span className="fs-13px text-secondary">
            Channels -{' '}
            <span className="fw-medium text-primary">
              {planData?.Channels ? 'Unlimited' : '___'}
            </span>
          </span>
        </div> */}
      </div>
      <div className="row mt-4">
        <div className="col-6">
          <label htmlFor="" className="mb-2 fs-13px text-secondary">
            Country
          </label>
          <h4 className="m-0 fs-13px fw-normal">
            {getCountryNameById(planData?.countryId) || '___'}
          </h4>
        </div>
        <div className="col-6">
          <label htmlFor="" className="mb-2 fs-13px text-secondary">
            Created At
          </label>
          <h4 className="m-0 fs-13px fw-normal">
            {moment(planData?.createdAt)?.format('DD/MM/YYYY') || '___'}
          </h4>
        </div>
        <div className="col-12 mt-4">
          <label htmlFor="" className="mb-2 fs-13px text-secondary">
            Description
          </label>
          <h4 className="m-0 fs-13px fw-normal">{planData?.description || '___'}</h4>
        </div>
      </div>
    </div>
  );
}

export default ColumnTwo;
