import React, { useEffect, useRef } from 'react';

function UpgradeModal() {
  const modalRef = useRef(null);
  const changes = ['Agents - 4', 'Virtual Numbers - 2', 'Channels - Unlimited'];

  useEffect(() => {
    const modalElement = modalRef.current;
    if (!modalElement) return undefined;

    const handleModalShow = () => {
      modalElement.removeAttribute('aria-hidden');
    };

    const handleModalHide = () => {
      modalElement.setAttribute('aria-hidden', 'true');
    };

    modalElement.addEventListener('shown.bs.modal', handleModalShow);
    modalElement.addEventListener('hidden.bs.modal', handleModalHide);

    return () => {
      modalElement.removeEventListener('shown.bs.modal', handleModalShow);
      modalElement.removeEventListener('hidden.bs.modal', handleModalHide);
    };
  }, []);

  const features = [
    'Number Porting',
    'Essential Call Queues',
    'Wait Queues',
    'Voicemail',
    'Warm Transfer',
    'Call Recording',
    'Pre-built Reports',
    'Parallel Calling',
    'Queue Transfer',
  ];

  return (
    <div
      ref={modalRef}
      className="modal fade"
      id="upgrade-modal"
      tabIndex="-1"
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
      data-bs-backdrop="static"
    >
      <div className="modal-dialog" style={{ maxWidth: '762px', width: '100%' }}>
        <div className="modal-content border shadow-1">
          <div className="modal-body p-23px text-primar text-primary">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h4 className="m-0 fs-16px fw-500">Change Subscription Plan to Growth</h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={(e) => {
                  e.currentTarget.blur();
                }}
              />
            </div>
            <p className="fs-13px fw-500 text-secondary">
              Confirm with major changes in your current Plan based on new Plan
            </p>
            <div
              className="rounded-2 p-3 d-flex gap-2 flex-wrap mb-4"
              style={{ border: '1px solid #CCCDD0' }}
            >
              {changes.map((item, index) => (
                <span
                  className="px-3 py-2 rounded-2 d-inline-block text-white fs-13px"
                  style={{ backgroundColor: '#91AED6' }}
                  key={index}
                >
                  {item}
                </span>
              ))}
            </div>
            <h4 className="mb-3 fs-13px fw-500">
              Additional Features those will be get on new plan
            </h4>
            <div className="row">
              {features.map((item, index) => (
                <div className="col-lg-4 col-md-6 mb-2" key={index}>
                  <div className="d-flex align-items-center gap-2">
                    <img src="/sub-and-billing/green-tick-bg.svg" alt="" />
                    <span>{item}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-2 p-3" style={{ backgroundColor: '#E9F1FE' }}>
              <h4 className="fs-13px fw-500 mb-2 text-center">
                Reach out us for more information.
              </h4>
              <p className="fs-13px mb-1 text-center">
                Contact our Sales Team <span className="fw-500">+1 56784536278</span>
              </p>
              <p className="fs-13px m-0 text-center">
                Write us an email to<span className="fw-500"> : support@gsoftcomm.net.</span>
              </p>
            </div>
            <div className="mt-4 d-flex align-items-center gap-3">
              <button type="button" className="button__black" onClick={(e) => e.preventDefault()}>
                Proceed with Mail
              </button>
              <button
                type="button"
                className="button__white"
                data-bs-dismiss="modal"
                onClick={(e) => {
                  e.currentTarget.blur();
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpgradeModal;
