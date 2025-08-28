import React from 'react';

function ChanalDetails({ show, onClose, lotName, lotId, chanalDetails, setShow }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? ' show' : 'hiding'} `}
        tabIndex="-1"
        id="offcanvasAddChannel"
        aria-labelledby="offcanvasAddChannelLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-center">
          <div className="d-flex flex-column">
            <p className="fs-16px text-primary fw-medium mb-0">Channel </p>
            <p className="mb-0 text-secondary">{lotName || ' _'}</p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
            />
          </div>
        </div>

        <div className="offcanvas-body p-23px pt-0px">
          {chanalDetails?.map((chanal, index) => (
            <div className="shadow-6 py-4 px-3 rounded mt-2" key={index}>
              <h5 className="fs-13px mb-3">{lotName || ' _'}</h5>
              <div className="d-flex align-items-center justify-content-between py-2 px-2 rounded">
                <div>
                  <p className="fs-13px mb-0">Channel Count:</p>
                </div>
                <div>
                  <p className="mb-0 text-primary">{chanal?.attributes?.channel_count || ' _'}</p>
                </div>
              </div>

              <div className="d-flex align-items-center justify-content-between py-2 px-2 rounded">
                <div>
                  <p className="fs-13px mb-0">MRC Amount:</p>
                </div>
                <div>
                  <p className="mb-0 text-primary">
                    {chanal?.attributes?.monthly_free_usage_amount || ' _'}
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-center justify-content-between py-2 px-2 rounded">
                <div>
                  <p className="fs-13px mb-0">MRC(Inc) Amount:</p>
                </div>
                <div>
                  <p className="mb-0 text-primary">
                    {chanal?.attributes?.monthly_recurring_cost || ' _'}
                  </p>
                </div>
              </div>
              <div className="d-flex flex-column py-2 px-2 mt-3">
                <p className="mb-0 text-secondary">Description</p>
                <p className="mb-0 text-primary mt-2"> {chanal?.attributes?.description || ' _'}</p>
              </div>
            </div>
          ))}
          <div className="d-flex justify-content-start align-items-center mt-4 gap-2 border-0 ps-0">
            <button
              type="button"
              className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
              onClick={(e) => {
                e.preventDefault();
                setShow({
                  isVisible: true,
                  type: 'add-chanals',
                  lotName,
                  lotId,
                });
              }}
            >
              Add Channel
            </button>
          </div>
        </div>
      </div>
      <div className={`modal-backdrop ${show ? 'show' : 'd-none'}`} />
    </>
  );
}

export default ChanalDetails;
