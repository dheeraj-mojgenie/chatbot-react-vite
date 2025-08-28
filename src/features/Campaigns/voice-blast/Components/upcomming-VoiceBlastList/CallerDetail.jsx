import React, { useState } from 'react';
import PaginationWithCount from '../../../../../common/components/pagination/PaginationWithCount';
import TopDealTab from './TopDealTab';
import NewEmiOption from './NewEmiOption';

function CallerDetail({ showModal, onCancel }) {
  const [showMore, setShowMore] = useState(false);
  const [showTab, setShowTab] = useState(false);

  return (
    <div
      className={`caller-detail-outer shadow p-4 rounded position-fixed scroll-custom bg-white  ${
        showModal ? '' : 'd-none'
      }`}
    >
      <div className="campaign-new-contact" style={{ margin: '0' }}>
        <div className="bg-light-orange-white rounded p-4">
          <div className="d-flex justify-content-between flex-column flex-sm-row contact-detail-wrap">
            <div className="d-flex gap-3 flex-column flex-sm-row">
              <div>
                <img src="/assets/jhon-j.svg" alt="" />
              </div>
              <div>
                <h6>John Doe 555</h6>
                <p>Forerun Global</p>
                <p className="mb-0">
                  Active Campaigns: <span className="fw-500">2</span>
                </p>
              </div>
            </div>

            <div>
              <p className="mb-1">
                <img src="/assets/email.svg" alt="" />{' '}
                <a href="mailto:JohnD@company.com">JohnD@company.com</a>
              </p>
              <p>
                <img src="/assets/call_outcomin.svg" alt="" />{' '}
                <a href="#/" className="text-secondary">
                  +989235677865
                </a>
              </p>
              <p className="mb-0">United States of America</p>
            </div>

            <div className="d-flex gap-3 align-items-end justify-content-center mt-3 mt-sm-0">
              <a
                className="row-action-caller p-1"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <div>
                  <img src="/assets/swap.svg" alt="" />
                </div>
              </a>
              <a
                className="row-action-caller p-1"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <div>
                  <img src="/assets/edit-voice.svg" alt="" />
                </div>
              </a>
              <a
                className="row-action-caller p-1"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <div>
                  <img src="/assets/delete-voice.svg" alt="" />
                </div>
              </a>
              <a className="bg-black p-1" href="#/">
                <div>
                  <img src="/assets/close.svg" alt="" onClick={onCancel} />
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="shadow-11 rounded p-4 mt-4">
          <div id="visibleText">
            <h6 className="mb-3 fs-14px text-primary fw-500 mt-2">Basic details</h6>

            <div className="row">
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">First Name</p>
                <p className="text-primary">John</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Middle Name</p>
                <p className="text-primary">-</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Last Name</p>
                <p className="text-primary">Doe</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Phone (Personal)</p>
                <p className="text-primary">+989235677865</p>
              </div>
            </div>

            <div className="row">
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Phone (Work)</p>
                <p className="text-primary">+989235677865</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Email (Personal)</p>
                <a href="mailto:JohnD@company.com" className="text-darker-blue">
                  JohnD@company.com
                </a>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary mt-3 mt-sm-0">Email (Work)</p>
                <a href="mailto:JohnD@company.com" className="text-darker-blue">
                  JohnD@company.com
                </a>
              </div>
            </div>
          </div>

          <div id="hiddenText" className={`${showMore ? '' : 'hidden-content'}`}>
            <hr />

            <h6 className="mb-3 fs-14px text-primary fw-500 mt-4">Company</h6>

            <div className="row">
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Company</p>
                <p className="text-primary">Forerun Global</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Industry</p>
                <p className="text-primary">Voice</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Country</p>
                <p className="text-primary">India</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Website</p>
                <a href="#/" className="text-break">
                  http://www.avirasoft.tech.com
                </a>
              </div>
            </div>

            <div className="row">
              <div className="col-sm-3">
                <p className="mb-1 text-secondary mt-3 mt-sm-0">Job Title</p>
                <p className="text-primary">Manager</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Domain</p>
                <p className="text-primary">Telecom</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Department</p>
                <p className="text-primary">Telecom</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Zip Code</p>
                <p className="text-primary">683424</p>
              </div>
            </div>
            <hr />
            <h6 className="mb-3 fs-14px text-primary fw-500 mt-4">Other Details</h6>
            <div className="row">
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Created on</p>
                <p className="text-primary">23/05/2023</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Source</p>
                <p className="text-primary">-</p>
              </div>
              <div className="col-sm-3">
                <p className="mb-1 text-secondary">Time Zone</p>
                <p className="text-primary">GMT+5:30</p>
              </div>
            </div>

            <hr />

            <h6 className="mb-3 fs-14px text-primary fw-500 mt-4">Social Networks</h6>
            <p className="mb-0">
              <img src="/assets/facebook-icon.svg" alt="" /> http://www.facebook.com/avira..
            </p>
          </div>

          <div className="text-center mt-3 mb-2" onClick={() => setShowMore(!showMore)}>
            <img
              id="arrowIcon"
              src="/assets/forward.svg"
              alt="Up Arrow"
              className={`${showMore ? 'upside-down' : ''}`}
            />{' '}
            <a href="#/" id="toggleButton">
              {showMore ? 'View less details' : ' View more details'}
            </a>
          </div>
        </div>

        <div className="shadow-6 mt-4 p-4 rounded">
          <h6 className="mb-3 fs-14px text-primary fw-500">Campaign details</h6>

          <div className="row">
            <div className="col-sm-12 col-lg-6">
              <div className="d-flex justify-content-between bg-input-gray rounded p-3 p-sm-4 gap-2">
                <div className="d-flex gap-3">
                  <div>
                    <img src="/assets/call-chat-img.svg" alt="" />
                  </div>
                  <div>
                    <h6 className="mb-2">Top deal 2023</h6>
                    <p className="mb-1 text-primary">Call Campaign | Transactional</p>
                    <p className="mb-0 text-secondary">
                      End by: <span className="text-primary">23-05-2023 4.30 PM</span>
                    </p>
                  </div>
                </div>

                <div className="d-flex flex-column justify-content-between align-items-end">
                  <div className="dropdown">
                    <a href="#/" data-bs-toggle="dropdown">
                      <span
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        data-bs-original-title="Options"
                        className=""
                      >
                        {' '}
                        <img src="/assets/more_vertical.svg" alt="" />
                      </span>
                    </a>
                    <ul className="dropdown-menu dropdown-menu dropdown-menu-start dropdown-menu-lg-end dropdown-menu-group p-1">
                      <li className="caller-select">
                        <a
                          // data-bs-toggle="modal"
                          // data-bs-target="#addtoCampaign"
                          href="#/"
                          id="removeProgressBtn"
                          className="dropdown-item py-3 px-4 remove-progress"
                          onClick={(e) => {
                            e.preventDefault();
                          }}
                        >
                          Remove from campaign
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="text-mango-orange fs-13px in-progress p-2 rounded fw-500">
                    In Progress
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-lg-6">
              <div className="d-flex justify-content-between bg-input-gray rounded p-3 p-sm-4 mt-3 mt-lg-0 gap-2">
                <div className="d-flex gap-3">
                  <div>
                    <img src="/assets/new-emi.svg" alt="" />
                  </div>
                  <div>
                    <h6 className="mb-2">Top deal 2023</h6>
                    <p className="mb-1 text-primary">Call Campaign | Transactional</p>
                    <p className="mb-0 text-secondary">
                      End by: <span className="text-primary">23-05-2023 4.30 PM</span>
                    </p>
                  </div>
                </div>

                <div className="d-flex flex-column justify-content-between align-items-end">
                  <div className="dropdown">
                    <a href="#/" data-bs-toggle="dropdown">
                      <span
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        data-bs-original-title="Options"
                        className=""
                      >
                        {' '}
                        <img src="/assets/more_vertical.svg" alt="" />
                      </span>
                    </a>
                    <ul className="dropdown-menu dropdown-menu dropdown-menu-start dropdown-menu-lg-end dropdown-menu-group p-1">
                      <li className="caller-select">
                        <a
                          // data-bs-toggle="modal"
                          // data-bs-target="#addtoCampaign"
                          href="#/"
                          id="removeCompleteBtn"
                          className="dropdown-item py-3 px-4 remove-complete"
                          onClick={(e) => {
                            e.preventDefault();
                          }}
                        >
                          Remove from campaign
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="fs-13px completed p-2 rounded fw-500">Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="con mt-4 shadow-11 rounded px-4 py-2">
          <ul className="nav nav-tabs d-flex ps-0 mb-0 col-lg-12" id="myTab" role="tablist">
            <li className="nav-item pe-4" role="presentation">
              <a
                href="#/"
                className={`nav-calendar-link py-3 px-0 fw-medium nav-link text-primary ${
                  showTab ? '' : 'active'
                }`}
                id="did"
                // data-bs-toggle="tab"
                // data-bs-target="#tab-did"
                type="button"
                role="tab"
                // aria-controls="did-tab"
                // aria-selected="true"
                onClick={() => setShowTab(false)}
              >
                Top deal 2023
              </a>
            </li>
            <li className="nav-item pe-4" role="presentation">
              <a
                href="#/"
                className={`nav-calendar-link py-3 px-0 fw-medium nav-link text-primary ${
                  showTab ? 'active' : ''
                }`}
                id="toll-tab"
                // data-bs-toggle="tab"
                // data-bs-target="#tab-toll-free"
                type="button"
                role="tab"
                // aria-controls="call"
                // aria-selected="false"
                // tabIndex="-1"
                onClick={() => setShowTab(true)}
              >
                New emi option
              </a>
            </li>
            <li className="d-flex gap-3 align-items-center ms-sm-auto mb-2 mb-sm-0 updated-con">
              <p className="mb-0">Last updated: 2 min ago</p>
              <a
                href="#/"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                data-bs-original-title="Refresh table"
                className=""
              >
                <img src="/assets/last-updated.svg" alt="" />
              </a>
            </li>
          </ul>

          <div className="tab-content" id="pills-tabContent">
            <div
              className={`tab-pane fade mb-3  ${showTab ? '' : 'active show'}`}
              id="tab-did"
              role="tabpanel"
              aria-labelledby="did-tab"
            >
              <div className="table-responsive vendor-plans-table mt-2">
                <table className="table table-width-mobile mb-0">
                  <thead>
                    <tr>
                      <th scope="col">Call From</th>
                      <th scope="col">Called On</th>
                      <th scope="col">Call Duration</th>
                      <th scope="col">Call Status</th>
                      <th scope="col">Call Recording</th>
                    </tr>
                  </thead>
                  <tbody>
                    <TopDealTab
                      number="+919948062177"
                      callbackDate="23/05/2023 4.30PM"
                      duration="00:00:18"
                      callbackStatus="Completed"
                      statusImg="/assets/green-dot.svg"
                      status="In Queue"
                      display="d-block"
                      visibility="d-none"
                    />

                    <TopDealTab
                      number="+918548062166"
                      callbackDate="23/05/2023 4.30PM"
                      duration="00:00:23"
                      callbackStatus="Completed"
                      statusImg="/assets/green-dot.svg"
                      status="In Queue"
                      display="d-none"
                      visibility="d-block"
                    />

                    <TopDealTab
                      number="+918548062166"
                      callbackDate="23/05/2023 4.30PM"
                      duration="00:00:00"
                      callbackStatus="Failed"
                      statusImg="/assets/failed.svg"
                      status="In Queue"
                      display="d-block"
                      visibility="d-none"
                    />

                    <TopDealTab
                      number="+918548062166"
                      callbackDate="23/05/2023 4.30PM"
                      duration="00:01:05"
                      callbackStatus="No Answer"
                      statusImg="/assets/gray-dot.svg"
                      status="In Queue"
                      display="d-block"
                      visibility="d-none"
                    />

                    <TopDealTab
                      number="+918548062166"
                      callbackDate="23/05/2023 4.30PM"
                      duration="00:01:05"
                      callbackStatus="Busy"
                      statusImg="/assets/busy-dot.svg"
                      status="In Queue"
                      display="d-block"
                      visibility="d-none"
                    />
                  </tbody>
                </table>
              </div>
              <PaginationWithCount handlePagination={() => {}} />
            </div>

            <div
              className={`tab-pane fade mb-2  ${showTab ? 'active show' : ''}`}
              id="tab-toll-free"
              role="tabpanel"
              aria-labelledby="toll-free-tab"
            >
              <div className="table-responsive vendor-plans-table mt-3">
                <table className="table table-width-mobile mb-0">
                  <thead>
                    <tr>
                      <th scope="col">Sender ID</th>
                      <th scope="col">Date and Time</th>
                      <th scope="col">Status</th>
                      <th scope="col">Status Code</th>
                    </tr>
                  </thead>
                  <tbody>
                    <NewEmiOption
                      senderId="SMS5687852"
                      callbackDate="23/05/2023 4.30PM"
                      callbackStatus="Sent"
                      statusImg="/assets/green-dot.svg"
                      statusCode="DELIVERED_TO_HANDSET"
                    />

                    <NewEmiOption
                      senderId="SMS5687852"
                      callbackDate="23/05/2023 4.30PM"
                      callbackStatus="Sent"
                      statusImg="/assets/green-dot.svg"
                      statusCode="DELIVERED_TO_HANDSET"
                    />

                    <NewEmiOption
                      senderId="SMS5687852"
                      callbackDate="23/05/2023 4.30PM"
                      callbackStatus="Failed"
                      statusImg="/assets/failed.svg"
                      statusCode="FAILED_DLT_CONSENT_ERROR"
                    />

                    <NewEmiOption
                      senderId="SMS5687852"
                      callbackDate="23/05/2023 4.30PM"
                      callbackStatus="Failed"
                      statusImg="/assets/failed.svg"
                      statusCode="FAILED_DLT_CONSENT_ERROR"
                    />

                    <NewEmiOption
                      senderId="SMS5687852"
                      callbackDate="23/05/2023 4.30PM"
                      callbackStatus="Busy"
                      statusImg="/assets/busy-dot.svg"
                      statusCode="FAILED_DLT_CONSENT_ERROR"
                    />
                  </tbody>
                </table>
              </div>
              <PaginationWithCount handlePagination={() => {}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CallerDetail;
