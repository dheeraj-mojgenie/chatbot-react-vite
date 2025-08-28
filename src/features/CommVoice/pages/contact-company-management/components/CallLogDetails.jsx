/* eslint-disable max-len */
import React from 'react';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';

function CallLogDetails({ isVisible, onClose, callLog = {} }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end offcanvas-size-xl ${isVisible ? 'show' : ''}`}
        tabIndex="-1"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-0px">
          <h5 className="offcanvas-title fs-16px fw-medium" id="offcanvasCallLogLabel">
            Call Details
          </h5>
          <button type="button" className="btn-close" onClick={onClose} />
        </div>
        <div className="offcanvas-body p-23px">
          <div className="mt-4">
            <div className="d-flex flex-column flex-lg-row justify-content-center p-3 rounded bg-ash-white gap-4 call-detail-pop">
              <div className="d-flex gap-2">
                <div>
                  <img src="/assets/forerun-build.svg" alt="" />
                </div>
                <div className="d-flex flex-column">
                  <p className="mb-0 fw-medium">{callLog?.attributes?.company || '_'}</p>
                  <p className="mb-0 text-secondary">{callLog?.attributes?.phone || '_'}</p>
                </div>
              </div>
              <div>
                <img src="/assets/log.svg" alt="" />
              </div>
              <div className="d-flex gap-2">
                <div>
                  <img src="/assets/user-empty.svg" alt="" />
                </div>
                <div className="d-flex flex-column">
                  <p className="mb-0 fw-medium">{callLog?.attributes?.phone || '_'}</p>
                  <p className="mb-0 text-secondary">{callLog?.attributes?.company || '_'}</p>
                </div>
              </div>
              <div>
                <img src="/assets/speaker.svg" alt="" />
              </div>
            </div>
          </div>
          <div className="tab-ticket mt-4">
            <ul
              className="nav nav-pills nav-call-details bg-white mb-3 d-flex align-items-center justify-content-between rounded"
              id="pills-tab-search"
              role="tablist"
            >
              <li
                className="nav-item new-ticket-mb nav-call-tab text-start active"
                id="pills-ticket"
                data-bs-toggle="pill"
                data-bs-target="#pills-new-ticket-reopen"
                role="presentation"
                style={{ width: '50%' }}
              >
                <span className="fw-medium">Call info</span>
              </li>
              <li
                className="nav-item new-ticket-mb text-start nav-call-tab"
                role="presentation"
                id="pills-profile-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-ext-ticket-reopen"
                style={{ width: '50%' }}
              >
                <span className="fw-medium d-flex align-items-center ">Call timeline</span>
              </li>
            </ul>
            <div className="tab-content" id="pills-tabContent">
              <div
                className="tab-pane fade show active mt-4"
                id="pills-new-ticket-reopen"
                role="tabpanel"
                aria-labelledby="pills-home-tab"
              >
                <div className="table-responsive">
                  <table className="table table-call-log">
                    <tbody>
                      {callLog?.attributes?.call_log?.map((row, rowIndex) => (
                        <tr key={rowIndex} className="mt-5">
                          {row.map((item, itemIndex) => (
                            <td key={itemIndex}>
                              <div className="d-flex flex-column">
                                <p className="mb-0 text-secondary">{item.label}</p>
                                <p className="mb-0 text-primary fw-medium">{item.value}</p>
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {/* {callLog?.attributes?.call_log && !callLog?.isLoading && <NoMatchingRecords />} */}
                  <NoMatchingRecords />
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="pills-ext-ticket-reopen"
                role="tabpanel"
                aria-labelledby="pills-profile-tab"
              >
                <div className="call-timeline">
                  <div className="d-flex gap-4">
                    <a
                      href="/#"
                      className="text-blue-active fw-medium"
                      onClick={(e) => e.preventDefault()}
                    >
                      <img className="pe-1" src="/assets/csv.svg" alt="" />
                      To CSV
                    </a>
                    <a
                      href="/#"
                      className="text-blue-active fw-medium"
                      onClick={(e) => e.preventDefault()}
                    >
                      <img className="pe-1" src="/assets/excel.svg" alt="" />
                      To Excel
                    </a>
                  </div>
                  <div className="sidebar-timeline">
                    <div className="sidebar-timeline">
                      {callLog?.attributes?.call_timeline?.map((item) => (
                        <div key={item.id} className={`user-timeline ${item.type}`}>
                          <div className="user-action p-1">
                            <div className="text-primary">
                              <span className="fw-medium pe-2">{item.action}</span>
                              {item.phone}
                              <span />
                            </div>
                            <div className="text-secondary p-1 rounded bg-harp">{item.time}</div>
                          </div>
                        </div>
                      ))}
                      {/* {callLog?.attributes?.call_timeline?.length === 0 && !callLog?.isLoading && (
                        <NoMatchingRecords />
                      )} */}
                      <NoMatchingRecords />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isVisible && <div className="modal-backdrop fade show" />}
    </>
  );
}

export default CallLogDetails;
