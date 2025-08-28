import React, { useEffect, useState } from 'react';

function CertificateApproveModal({ isVisible, onClose, isLoading, actionKey, title }) {
  const [key, setKey] = useState('');
  const handleClose = () => {
    setKey('');
    onClose();
  };

  useEffect(() => {
    setKey('');
  }, [isVisible === false]);

  return (
    <>
      <div
        className={`modal fade ${isVisible ? 'show' : 'hide'}`}
        id="certificate-approve-modal"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '509px' }}>
          <div className="modal-content border-0 shadow-1 ">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-top justify-content-between">
                <div>
                  <h4 className="fs-16px fw-500 m-0">Approve Document</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={handleClose} />
                </div>
              </div>
              <p className="fs-13px my-4">
                This action will approve the document <span className="fw-medium">{title}</span>{' '}
                under {title}.
              </p>
              <p className="fs-13px fw-400 m-0">Notes (optional)</p>
              <div className="mt-2 mb-4">
                <textarea
                  name=""
                  placeholder="Type here"
                  id=""
                  className="form-control bg-white"
                  style={{ height: '80px' }}
                  onChange={(e) => {
                    setKey(e.target.value);
                  }}
                  value={key}
                />
              </div>
              <div
                className="rounded p-12px mb-4 d-flex align-items-start gap-3"
                style={{ backgroundColor: '#F9F1DB' }}
              >
                <div>
                  <img src="/sub-and-billing/info__round__brown.svg" alt="" />
                </div>
                <div>
                  <p className="fs-13px m-0" style={{ color: '#6A4600' }}>
                    On approving the file. The registration process completed for the tenant and
                    accessible to the features.
                  </p>
                </div>
              </div>
              <div>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="button__black"
                    onClick={() => actionKey(key)}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Processing...' : 'Approve'}
                  </button>
                  <button type="button" className="button__white" onClick={handleClose}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" style={{ display: isVisible ? 'block' : 'none' }} />
    </>
  );
}

export default CertificateApproveModal;
