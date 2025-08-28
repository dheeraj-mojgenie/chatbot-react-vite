import React from 'react';
import InputForm from '../../Common/inputForm';
import Selectbox from '../../Common/Selectbox';

function AddFundModal({ show, onClose, setShowModal }) {
  return (
    <>
      <div
        className={`modal fade ${show ? 'show' : ''}`}
        id="addFundModal"
        style={{ display: show ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '509px' }}>
          <div className="modal-content border-0 shadow-1 ">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-top justify-content-between">
                <div>
                  <h4 className="fs-16px fw-500 m-0">Add Fund</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>

              <div className="mt-3">
                <label htmlFor="" className="fs-13px mb-2">
                  Customer Id
                </label>
                <Selectbox options={['Tnt-0000131', 'Tnt-0000132', 'Tnt-0000133']} />
              </div>
              {/* <div className="mt-3">
                <label htmlFor="" className="mb-2">
                  Amount Demanded (In ₹)
                </label>
                <input type="text" className="form-control bg-white" />
              </div> */}
              <div className="mt-3">
                <InputForm label="Amount Received (In ₹)" id="amountRec" type="text" />
              </div>

              {/* <div className="mt-3">
                <InputForm label="Tax Amount (In ₹)" id="tax" type="text" />
              </div> */}

              <div className="mt-3">
                <div className="form-group w-100">
                  <label className="text-primary mb-1" htmlFor="sDate">
                    Amount Received On
                  </label>
                  <input type="date" className="form-control clear-input bg-white" id="sDate" />
                </div>
              </div>
              <div className="mt-3">
                <div className="form-group w-100">
                  <label className="text-primary mb-1" htmlFor="eDate">
                    Amount Updated On
                  </label>
                  <input type="date" className="form-control pe-none" id="eDate" />
                </div>
              </div>
              <div className="mt-3">
                <div
                  id="drop-area"
                  className="d-flex  align-items-center justify-content-center mt-3 p-4 rounded logo-upload-div-modal"
                  style={{ backgroundColor: '#F3F7FF', border: '1px  dashed #645DF6' }}
                >
                  <img src="/gsoft-admin-invoice-and-payment/upload.svg" alt="" />
                  <span className="fs-13px fw-500 ps-3 pe-2">Upload supporting documents.</span>
                  <label htmlFor="fileElem" className="button fs-13px">
                    <span className="color-blue-active">click here</span>
                  </label>
                  <input type="file" id="fileElem" style={{ display: 'none' }} />
                </div>
              </div>

              <div className="mt-3" />

              <div>
                <div className="d-flex align-items-center gap-3 mt-4">
                  <button
                    type="button"
                    className="button__black"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowModal({
                        isVisible: true,
                        type: 'add-fund-success-modal',
                      });
                    }}
                  >
                    Confirm & Raise Invoice
                  </button>
                  <button type="button" className="button__white" onClick={onClose}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default AddFundModal;
