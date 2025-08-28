import React, { useState } from 'react';

import CheckboxSlider from '../../../common/components/forms/CheckboxSlider';
import Checkbox from '../../../common/components/forms/Checkbox';

function EditCreditPackModal({ show, onClose }) {
  const [commVoice, setCommVoice] = useState(true);
  const [commChat, setCommChat] = useState(false);
  const [commDesk, setCommDesk] = useState(false);
  const [commCampaign, setCommCampaign] = useState(false);

  const CommVoiceClickHandler = () => {
    setCommVoice(false);
  };

  const CommChatClickHandler = () => {
    setCommChat(false);
  };

  const CommDeskClickHandler = () => {
    setCommDesk(false);
  };

  const CommCampaignClickHandler = () => {
    setCommCampaign(false);
  };

  if (show) {
    return (
      <>
        <div
          className="modal fade show"
          id="edit__credit__pack"
          tabIndex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog">
            <div className="modal-content border-0">
              <div className="modal-body p-4">
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <div>
                    <h4 className="fs-16px fw-500 m-0">Edit Credit Pack</h4>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                      onClick={onClose}
                    />
                  </div>
                </div>
                {/* #################################################### */}
                <div className="mb-3">
                  <label className="fs-13px fw-regular mb-2">Product(s)</label>
                  <div className="dropdown">
                    <div
                      className="form-control bg-white p-2 pe-5 position-relative cursor-pointer"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      style={{ minHeight: '38px' }}
                    >
                      <ul className="d-flex gap-2 p-0 flex-wrap">
                        <li
                          className={`d-flex gap-3 align-items-center rounded px-2 py-1 ${
                            commVoice === true ? '' : 'd-none'
                          }`}
                          style={{ backgroundColor: '#D0EBFF' }}
                        >
                          <p className="fs-13px m-0">Comm voice</p>
                          <img
                            className="cursor-pointer"
                            src="/sub-and-billing/blue__close.svg"
                            alt=""
                            onClick={CommVoiceClickHandler}
                          />
                        </li>
                        <li
                          className={`d-flex gap-3 align-items-center rounded px-2 py-1 ${
                            commChat === true ? '' : 'd-none'
                          }`}
                          style={{ backgroundColor: '#D0EBFF' }}
                        >
                          <p className="fs-13px m-0">Comm chat</p>
                          <img
                            className="cursor-pointer"
                            src="/sub-and-billing/blue__close.svg"
                            alt=""
                            onClick={CommChatClickHandler}
                          />
                        </li>
                        <li
                          className={`d-flex gap-3 align-items-center rounded px-2 py-1 ${
                            commDesk === true ? '' : 'd-none'
                          }`}
                          style={{ backgroundColor: '#D0EBFF' }}
                        >
                          <p className="fs-13px m-0">Comm desk</p>
                          <img
                            className="cursor-pointer"
                            src="/sub-and-billing/blue__close.svg"
                            alt=""
                            onClick={CommDeskClickHandler}
                          />
                        </li>
                        <li
                          className={`d-flex gap-3 align-items-center rounded px-2 py-1 ${
                            commCampaign === true ? '' : 'd-none'
                          }`}
                          style={{ backgroundColor: '#D0EBFF' }}
                        >
                          <p className="fs-13px m-0">Comm campaign</p>
                          <img
                            className="cursor-pointer"
                            src="/sub-and-billing/blue__close.svg"
                            alt=""
                            onClick={CommCampaignClickHandler}
                          />
                        </li>
                      </ul>
                    </div>
                    <ul className="dropdown-menu p-0" style={{ width: '100%' }}>
                      <li className="p-3 py-2 cursor-pointer">
                        <Checkbox title="Comm voice" id="comm__voice" />
                      </li>
                      <li className="p-3 py-2 cursor-pointer">
                        <Checkbox title="Comm chat" id="comm__chat" />
                      </li>
                      <li className="p-3 py-2 cursor-pointer">
                        <Checkbox title="Comm desk" id="comm__desk" />
                      </li>
                      <li className="p-3 py-2 cursor-pointer">
                        <Checkbox title="Comm campaign" id="comm__campaign" />
                      </li>
                    </ul>
                  </div>
                </div>
                {/* #################################################### */}
                <div className="mb-3">
                  <label htmlFor="" className="fs-13px fw-regular mb-2">
                    Credit
                  </label>
                  <div className="position-relative">
                    <span
                      className="fs-13px fw-regular position-absolute"
                      style={{ top: '50%', right: '8px', transform: 'translateY(-50%)' }}
                    >
                      ₹
                    </span>
                    <input type="text" placeholder="500" className="form-control bg-white" />
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2 my-4">
                  <div>
                    <CheckboxSlider checked="true" />
                  </div>
                  <p className="fs-13px m-0">Active</p>
                </div>
                <div className="d-flex align-items-center gap-3 pt-1">
                  <button
                    type="button"
                    className="btn bg-black fw-medium fs-13px text-white px-3"
                    data-bs-dismiss="modal"
                    id="edit__pack"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    className="fs-13px d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3"
                    data-bs-dismiss="modal"
                    onClick={onClose}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop fade show" />
      </>
    );
  }
  return null;
}

export default EditCreditPackModal;
