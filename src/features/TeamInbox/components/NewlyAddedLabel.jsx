import React from 'react';

function NewlyAddedLabel() {
  return (
    <div id="labelTextChat" className="d-none">
      <div className="d-flex align-items-center justify-content-center mt-3">
        <div
          className="ribbon d-flex align-items-center p-8px bg-lavender-mist-light text-blue-active position-relative text-center border-0 alert alert-dismissible fade show"
          role="alert"
        >
          <img src="/assets/label-blue.svg" alt="" />
          <p className="mb-0 ps-2">Label_2023_submission</p>
          <a
            className="ps-2 pe-2"
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
            data-bs-dismiss="alert"
            aria-label="Close"
          >
            <img src="/assets/close-blue.svg" alt="" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default NewlyAddedLabel;
