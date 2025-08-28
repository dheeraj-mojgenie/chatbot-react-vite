import React from 'react';
import PlanList from './PlanList';

function SubscriptionPlansOffCanvas({
  show,
  setShow,
  isProcessing,

  action,
}) {
  const hanldeClose = () => {
    setShow({ isVisible: false, type: '' });
  };
  return (
    <>
      <div
        className={`offcanvas offcanvas-end   ${show ? 'showing' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasPlan"
        aria-labelledby="offcanvasPlanLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px">
          <div>
            <p className="mb-0 offcanvas-title text-dark fs-16px fw-medium" id="offcanvasPlanLabel">
              Plan Preview
            </p>
          </div>
          <div className="d-flex gap-2 align-items-center ms-auto">
            <a
              href="/comm-telephony/plans-billing/subscription/edit-plan/"
              className="text-blue-active"
            >
              Edit Plan
            </a>
            <button type="button" className="btn-close" onClick={hanldeClose} aria-label="Close" />
          </div>
        </div>
        <div className="offcanvas-body scroll-custom p-23px pt-0px">
          <div className="shadow-6 rounded p-3 mt-3">
            <p className="text-pale-gray fs-16px  fw-medium mb-1">Growth</p>
            <p className="fw-bolder fs-23px text-black">₹ 3800</p>
            <p className="text-primary fw-medium">Per Month + Pay/min billed Annually</p>
            <p className="fw-medium text-primary fs-15px">4000 minutes free</p>
            <p className="mb-1">
              <span className="fw-medium">4</span> Agent{' '}
            </p>
            <p className="mb-1">
              {' '}
              <span className="fw-medium">2</span> Virtual number{' '}
            </p>
            <p className="">
              <span className="fw-medium">Unlimited</span> channels
            </p>
            <p className="text-primary fw-medium">Features</p>
            <ul>
              <PlanList
                options={[
                  'Number Porting ',
                  'Essential Call Queues',
                  'Wait Queues ',
                  'Voicemail',
                  'Warm Transfer',
                  'Call Recording ',
                  'Pre-built Reports',
                  'Parallel Calling',
                  'Parallel Calling',
                  'Buy Local Numbers ',
                  'Buy Toll-free Numbers (international)',
                  'Inbound Caller ID',
                  'Desktop Notifications',
                  'Call Notes',
                  'Custom Greetings',
                  ' Call Metrics',
                ]}
              />
            </ul>
          </div>
        </div>
      </div>
      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default SubscriptionPlansOffCanvas;
