import React from 'react';
import StatusBadge from '../../../common/components/badges/StatusBadge';
import SuccessBadge from '../../../common/components/badges/SuccessBadge';

function SearchResultDetails() {
  return (
    <>
      <div className="p-4">
        <a href="/team-inbox">
          <img className="pe-3" src="/assets/arrow-left-blue.svg" alt="" />
          Back to search results
        </a>
      </div>
      {/* <!-- user details --> */}
      <div className="card-details-user p-4">
        <div className="d-flex flex-column align-items-center mb-4 text-center">
          <div className="d-flex align-items-center gap-4 w-100">
            <div className="d-flex">
              <div className="avatar h-10 w-10 d-inline-flex align-items-center justify-content-center text-center text text-uppercase bg-light-blue rounded-circle position-relative fs-3" />
            </div>
            <div className="d-flex flex-column gap-2">
              <span className="text-primary fw-500 fs-14">Amanda Hug</span>
              <span className="text-secondary">
                <a href="/#">
                  <i className="me-1">
                    <img src="/assets/location.svg" alt="" />
                  </i>
                </a>
                Location
              </span>
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center my-4">
          <i className="me-2">
            <img src="/assets/mail.svg" alt="" />
          </i>
          <a href="/#">name@example.com</a>
        </div>
        <div className="d-flex align-items-center my-3">
          <i className="me-2">
            <img src="/assets/call.svg" alt="" />
          </i>
          <a href="/#" className="text-secondary fw-500">
            +1 6573456228
          </a>
        </div>
        <div className="box-grey-footer bg-white rounded d-flex align-items-center p-3 mt-3">
          <span>
            <label className="text-secondary">Identifier:</label>
            74474012152860
          </span>
          <a href="/#" className="ms-auto">
            <img src="/assets/duplicate.svg" alt="" />
          </a>
        </div>
        <div className="mt-4">
          <button
            type="button"
            className="btn bg-dark text-center d-flex align-items-center text-white px-4 py-12px w-100 justify-content-center"
          >
            Start a New chat
          </button>
        </div>
      </div>
      {/* < />!-- user details --> */}
      {/* < />!-- search listing --> */}
      <div className="card rounded border-0 position-relative p-4">
        <div className="d-flex">
          <div className="card-round d-flex flex-nowrap">
            <div className="avatar-conv h-6 w-6 d-inline-flex align-items-center justify-content-center text-center text-uppercase position-relative fs-3" />
          </div>
          <div className="ps-3 w-100">
            <div className="d-flex">
              <div>
                <span className=" d-block fw-500 text-primary card-truncate">
                  Ticket has been created
                </span>
                <span className="text-gray-medium fs-12px d-block mt-2 card-truncate">
                  1 hour ago
                </span>
              </div>
            </div>
            <div className="d-flex align-items-center mt-3">
              <StatusBadge title="open" />

              <a
                className="text-contrast-blue fs-12 fw-normal bg-transparent align-items-center rounded-pill py-1 px-2 chat-whatsapp ms-auto"
                href="/#"
              >
                <i>
                  <img className="me-1" src="/assets/facebook.svg" alt="" />
                </i>
                Page-tuner
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-active rounded border-0 position-relative p-4">
        <div className="d-flex">
          <div className="card-round d-flex flex-nowrap">
            <div className="avatar-conv h-6 w-6 d-inline-flex align-items-center justify-content-center text-center text-uppercase position-relative fs-3" />
          </div>
          <div className="ps-3 w-100">
            <div className="d-flex">
              <div>
                <span className="d-block fw-medium text-primary card-truncate">
                  Ticket has been created
                </span>
                <span className="text-gray-medium fs-12px d-block mt-2 card-truncate">
                  1 hour ago
                </span>
              </div>
            </div>
            <div className="d-flex align-items-center mt-3">
              <SuccessBadge title="resolved" />
              <a
                className="text-contrast-blue fs-12 fw-normal bg-transparent align-items-center rounded-pill py-1 px-2 chat-whatsapp ms-auto"
                href="/#"
              >
                <i>
                  <img className="me-1" src="/assets/whatsapp.svg" alt="" />
                </i>
                Page-tuner
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="loading text-center mt-3 mb-3">
        <div
          className="spinner-border text-vampire-gray text-loader spinner-border-sm"
          role="status"
        >
          <span className="sr-only">Loading...</span>
        </div>
        <span>&nbsp;</span>
        Loading more conversations
      </div>
    </>
  );
}

export default SearchResultDetails;
