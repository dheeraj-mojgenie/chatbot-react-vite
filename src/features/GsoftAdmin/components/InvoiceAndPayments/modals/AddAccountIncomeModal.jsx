import React from 'react';
import InputForm from '../../Common/inputForm';
import Selectbox from '../../Common/Selectbox';

function AddAccountIncomeModal() {
  return (
    <div
      className="modal fade"
      id="addAccountIncome"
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
              className="mt-3 rounded p-10px mb-4 d-flex align-items-start gap-3"
              style={{ backgroundColor: '#E9F1FE' }}
            >
              <div className="d-flex gap-3">
                <p className="fs-13px mb-0">
                  <span className="pe-2">Add Under:</span>{' '}
                  <span>
                    <img src="/gsoft-admin-invoice-and-payment/folder-icon.svg" alt="" />
                  </span>{' '}
                  <span className="ps-2">Other Charges</span>
                </p>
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
                  id="add-income-toast"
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

export default AddAccountIncomeModal;
