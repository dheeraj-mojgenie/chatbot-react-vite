import React, { useEffect, useState } from 'react';

function EnablePlanModal({ show, actionKey, onClose, handleAction, isProcessing, name }) {
  const [key, setKey] = useState('');
  const [isDisabled, setIsDisabled] = useState(true);
  const handleOnClose = () => {
    setKey('');
    onClose();
  };
  useEffect(() => {
    if (key && key.toLocaleLowerCase() === actionKey?.toLocaleLowerCase()) {
      setIsDisabled(false);
    } else {
      setIsDisabled(true);
    }
  }, [key]);
  if (show) {
    return (
      <>
        <div
          className={`modal   fade   ${show ? 'show' : 'hiding'}`}
          style={show ? { display: 'block' } : {}}
          id="disable-modal"
          tabIndex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog" style={{ maxWidth: '535px' }}>
            <div className="modal-content border-0 p-4">
              <div className="modal-body position-relative">
                <button
                  type="button"
                  className="btn-close undefined position-absolute"
                  //   data-bs-dismiss="modal"
                  aria-label="Close"
                  style={{ top: '0', right: '-3px' }}
                  onClick={handleOnClose}
                />
                <h4 className="fs-16px fw-500 m-0">Enable plans</h4>
                <p className="fs-13px mt-2 mb-4 text-secondary">This action will enable the plan</p>
                <div>
                  <label htmlFor="" className="fs-13px mb-2">
                    Plan Name
                  </label>
                  <input
                    type="text"
                    placeholder="Plan name"
                    className="form-control bg-white"
                    disabled={false}
                    onChange={(e) => {
                      setKey(e.target.value);
                    }}
                  />
                </div>
                <div className="d-flex gap-3 mt-4">
                  <button
                    type="button"
                    className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                    id="disable-toast-btn"
                    // data-bs-dismiss="modal"
                    onClick={() => {
                      setKey('');
                      handleAction();
                    }}
                    disabled={isDisabled}
                  >
                    Enable
                  </button>
                  <button
                    type="button"
                    className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
                    data-bs-dismiss="modal"
                    onClick={handleOnClose}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {show && <div className="modal-backdrop fade show" />}
      </>
    );
  }
}

export default EnablePlanModal;
