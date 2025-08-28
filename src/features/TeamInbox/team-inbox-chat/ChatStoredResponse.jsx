import React from 'react';
import ImageBadge from '../../../common/components/badges/ImageBadge';
import StoredResponseSearch from '../team-inbox-user-listing/StoredResponseSearch';

function ChatStoredResponse() {
  return (
    <>
      {/* <!-- stored response float starts --> */}
      <div id="stored-response-float" className="bg-white shadow collapse floating-box rounded">
        <ul id="sr-menu" className="sr-menu">
          <div className="sr-box p-4" id="stored-procedure-details">
            <div className="d-flex justify-content-between align-items-center mb-3 gap-3">
              <div className="d-flex flex-column">
                <p className="fw-medium fs-14px text-primary mb-0">Stored Responses</p>
              </div>

              <ImageBadge
                bgColor="chat-blue"
                height="5"
                width="5"
                img="/assets/settings-agent-icon.svg"
              />
            </div>

            <li className="mb-4">
              <div className="d-flex flex-row align-items-center">
                <div className="d-flex flex-row align-items-center w-100">
                  <div className="input-group border-end-0 custom-search-sidebar rounded">
                    <span className="input-group-text bg-white" id="basic-addon1">
                      <img src="/assets/search-form.svg" alt="" />
                    </span>
                    <input
                      id="storedInputSearch"
                      type="search"
                      className="form-control border-start-0 px-0 bg-white search-input"
                      placeholder="Search stored response"
                      aria-label="search"
                      aria-describedby="basic-addon1"
                    />
                  </div>
                </div>
              </div>
            </li>
            <div id="searchListItems" className="sr-list-box scroll-custom pe-2">
              <li
                className="sr-title-link d-flex align-items-center justify-content-between mb-4 mt-4 gap-4"
                // role="button"
                data-bs-toggle="collapse"
                data-bs-target="#stored-response-search"
              >
                <div>
                  <img className="me-2" src="/assets/sr-message.svg" alt="" />
                  <span className="fw-medium calendar-link text-primary fs-13px title">
                    General
                  </span>
                </div>
                <div>
                  <img src="/assets/sr-right-arrow.svg" alt="" />
                </div>
              </li>
              <hr className="m-0 border-black o-16" />
              <li
                className="d-flex align-items-center justify-content-between mb-4 mt-4 gap-4"
                // role="button"
                data-bs-toggle="collapse"
                data-bs-target="#stored-response-search"
              >
                <div>
                  <img className="me-2" src="/assets/sr-message.svg" alt="" />
                  <span className="fw-medium calendar-link text-primary fs-13px title">
                    Custom Responses (2)
                  </span>
                </div>
                <div>
                  <img src="/assets/sr-right-arrow.svg" alt="" />
                </div>
              </li>
            </div>
            {/* <!-- stored response search  --> */}
            <div id="storedResponseSearchWrap" className="sr-search-box d-none">
              <StoredResponseSearch title="#config" desc="How to config bot feature Welcome ..." />

              <StoredResponseSearch title="#config" desc="How to config bot feature Welcome ..." />
            </div>

            {/* <!-- stored response search  end --> */}
          </div>
        </ul>
      </div>

      {/* <!-- stored response float ends --> */}

      {/* <!-- stored response list click details --> */}

      <div className="bg-white shadow-1 collapse floating-box rounded">
        <div className="d-flex flex-row align-items-center">
          <div className="d-flex flex-row align-items-center w-100">
            <div className="input-group border-end-0 custom-search-sidebar rounded">
              <span className="input-group-text bg-white" id="basic-addon1">
                <img src="/assets/search-form.svg" alt="" />
              </span>
              <input
                type="search"
                className="form-control border-start-0 px-0 bg-white search-input"
                placeholder="Search stored response"
                aria-label="search"
                aria-describedby="basic-addon1"
              />
            </div>
          </div>
        </div>
        <ul id="sr-menu" className="sr-menu">
          <div className="sr-box p-4">
            <StoredResponseSearch title="#config" desc="How to config bot feature Welcome ..." />
          </div>
        </ul>
      </div>

      <div
        id="stored-response-search"
        className="bg-white shadow collapse floating-box rounded mobile-flow-box"
      >
        <ul id="sr-menu" className="sr-menu">
          <div className="sr-box p-4">
            <div className="d-flex justify-content-between align-items-center mb-3 gap-3">
              <div className="d-flex flex-column">
                <p className="fw-medium fs-14px text-primary mb-0">
                  <a
                    data-bs-toggle="collapse"
                    data-bs-target="#stored-response-float"
                    id="stored-response-search-back"
                    href="/#"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    <img height="15" className="me-3" src="/assets/sr-back.svg" alt="" />
                  </a>
                  <img height="20" className="me-2" src="/assets/sr-message.svg" alt="" />
                  General (3)
                </p>
              </div>

              <ImageBadge
                bgColor="chat-blue"
                height="5"
                width="5"
                img="/assets/settings-agent-icon.svg"
              />
            </div>

            <li className="mb-4">
              <div className="d-flex flex-row align-items-center">
                <div className="d-flex flex-row align-items-center w-100">
                  <div className="input-group border-end-0 custom-search-sidebar rounded">
                    <span className="input-group-text bg-white" id="basic-addon1">
                      <img src="/assets/search-form.svg" alt="" />
                    </span>
                    <input
                      id="storedInputSearch"
                      type="search"
                      className="form-control border-start-0 px-0 bg-white search-input"
                      placeholder="Search stored response"
                      aria-label="search"
                      aria-describedby="basic-addon1"
                    />
                  </div>
                </div>
              </div>
            </li>
            <div className="sr-list-box scroll-custom pe-4">
              <StoredResponseSearch title="#config" desc="How to config bot feature Welcome ..." />
              <hr className="m-0 border-black o-16" />
              <StoredResponseSearch title="#config" desc="How to config bot feature Welcome ..." />
            </div>
          </div>
        </ul>
      </div>

      {/* <!-- stored response list click  details end --> */}
    </>
  );
}

export default ChatStoredResponse;
