import React from 'react';
import InputForm from '../../Common/inputForm';
import Selectbox from '../../Common/Selectbox';

function AddDirectIncomeModal() {
  return (
    <div
      className="modal fade"
      id="addDirectIncome"
      tabIndex="-1"
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog" style={{ maxWidth: '509px' }}>
        <div className="modal-content border-0 shadow-1 ">
          <div className="modal-body p-23px">
            <div className="d-flex align-items-top justify-content-between">
              <div>
                <h4 className="fs-16px fw-500 m-0">Add Direct Income</h4>
              </div>
              <div>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
            </div>
            <div
              className="mt-3 rounded p-10px mb-4 d-flex align-items-start gap-lg-3 gap-2"
              style={{ backgroundColor: '#E9F1FE' }}
            >
              <div className="d-flex gap-3">
                <p className="fs-13px mb-0">Add New:</p>
              </div>
              <div className="">
                <input
                  id="text-radio"
                  className="gs-radio"
                  name="compose-radio"
                  type="radio"
                  defaultChecked
                />
                <label
                  htmlFor="text-radio"
                  className="radio-tick-label text-primary fs-13px fw-400"
                >
                  Account
                </label>
              </div>
              <div className="">
                <input id="text-radio2" className="gs-radio" name="compose-radio" type="radio" />
                <label
                  htmlFor="text-radio2"
                  className="radio-tick-label text-primary fs-13px fw-400"
                >
                  Account Group
                </label>
              </div>
            </div>
            <div className="mt-3">
              <InputForm label="Account Name" id="accountName" value="Account name" type="text" />
            </div>

            <div className="mt-3">
              <label htmlFor="" className="fs-13px mb-2">
                Type
              </label>
              <Selectbox options={['-Select type-', 'Type-2', 'Type-3']} />
            </div>

            <div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <button
                  type="button"
                  className="button__black"
                  data-bs-dismiss="modal"
                  id="add-direct-toast"
                >
                  Add
                </button>
                <button type="button" className="button__white" data-bs-dismiss="modal">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddDirectIncomeModal;
