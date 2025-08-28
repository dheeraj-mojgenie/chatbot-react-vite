import React from 'react';
import CheckboxSlider from '../../../../common/components/forms/CheckboxSlider';
import { getFormErrorMessage, isFormFieldValid } from '../../../../common/helpers/utils';

function Step4PlanAddOns({ formik }) {
  return (
    <div>
      <h4 className="fs-14px fw-500 mb-3">Plan Add-Ons</h4>
      <div
        className="rounded p-4"
        style={{
          boxShadow: '0px 2px 4px 0px #0000001F',
          border: '1px solid rgba(84, 103, 133, 0.25)',
        }}
      >
        <h4 className="fw-500 fs-13px mb-3 text-capitalize">Add-On price breakups</h4>
        <div
          className={`px-3 py-2 rounded ${
            sessionStorage.getItem('checked') === 'true' ? 'd-none' : ''
          }`}
          style={{ border: '1px solid rgba(84, 103, 133, 0.25)' }}
        >
          <div className="row">
            <div className="col-md-6 mb-md-0 mb-3">
              <div className="d-flex align-items-center gap-3" style={{ height: '100%' }}>
                <div>
                  <CheckboxSlider
                    checked={formik.values.add_onAgents}
                    onClick={() => {
                      formik.setFieldValue('add_onAgents', !formik.values.add_onAgents);
                    }}
                  />
                </div>
                <div>
                  <p className="m-0">Agents</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex align-items-center gap-3">
                <label htmlFor="">Unit Price</label>
                <div className="position-relative" style={{ maxWidth: '190px', width: '100%' }}>
                  <span
                    className="fs-13px fw-regular position-absolute"
                    style={{ top: '50%', right: '8px', transform: 'translateY(-50%)' }}
                  >
                    ₹
                  </span>
                  <input
                    type="text"
                    name="add_onUnitPrice"
                    className="form-control bg-white"
                    value={formik.values.add_onUnitPrice}
                    onChange={formik.handleChange}
                    style={
                      isFormFieldValid(formik, 'add_onUnitPrice') ? { border: '1px solid red' } : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'add_onUnitPrice')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Step4PlanAddOns;
