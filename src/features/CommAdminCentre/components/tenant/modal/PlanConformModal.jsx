import React from 'react';

function PlanConformModal({
  isVisible,
  onClose,
  isLoading = false,
  actionKey,
  title = 'Tenant Creation.',
  subTitle = '',
}) {
  return (
    <>
      <div
        className={`modal fade ${isVisible ? 'show' : ''}`}
        id="DeleteModal"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '509px' }}>
          <div className="modal-content border-0 shadow-1 ">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-top justify-content-between">
                <div>
                  <h4 className="fs-16px fw-500 m-0">{title}</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>
              <p className="fs-13px my-4">
                You are about to select the plan <span className="fw-medium">{subTitle}</span> for
                your tenant creation.
              </p>
              <div
                className="rounded p-12px mb-4 d-flex align-items-start gap-3"
                style={{ backgroundColor: '#F9F1DB' }}
              >
                <div>
                  <img src="/sub-and-billing/info__round__brown.svg" alt="" />
                </div>
                <div>
                  <p className="fs-13px m-0" style={{ color: '#6A4600' }}>
                    Once confirmed, this plan will be associated with your tenant and determine your
                    available features.
                  </p>
                </div>
              </div>
              <div>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="button__blue__large"
                    disabled={isLoading}
                    onClick={actionKey}
                    style={{ height: 'auto' }}
                  >
                    {isLoading ? 'Confirming...' : 'Confirm'}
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
      <div className="modal-backdrop fade show" style={{ display: isVisible ? 'block' : 'none' }} />
    </>
  );
}

export default PlanConformModal;
