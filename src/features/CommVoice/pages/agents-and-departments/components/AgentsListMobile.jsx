import React from 'react';
import AgentUserListingMob from './AgentUserListingMob';
import AgentBadge from './AgentBadge';

function AgentsListMobile() {
  return (
    <div className="d-block d-lg-none">
      <div>
        <table className="table agent-table mb-2">
          <tbody>
            <div className="agent-table-row bg-white shadow-deep rounded mb-3 p-3">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div>
                  <div className="d-flex align-items-center gap-3">
                    <div
                      role="button"
                      className="user-profile-icon bg-gray-blue d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded-circle fw-semibold"
                    >
                      <img src="/assets/anne.svg" alt="" />
                      <img src="/assets/selected-img.svg" alt="" style={{ display: 'none' }} />
                    </div>
                    <div className="d-flex flex-column justify-content-start">
                      <a href="/comm-telephony/agent-profile" className="text-primary fw-medium">
                        Steven Paul
                      </a>
                      <div className="text-secondary">Ext. 1234</div>
                    </div>
                  </div>
                </div>
                <div>
                  <span>
                    <p className="bg-sandwisp rounded text-red-fox fs-12px fw-normal my-0 px-2 py-1 d-inline-flex">
                      Organization admin
                    </p>
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div>
                  <div className="d-flex flex-column">
                    <div>
                      <a className="text-blue-active fw-normal" href="#/">
                        Paige@example.com
                      </a>
                    </div>
                    <div>
                      <span className="text-secondary">+12345678312</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div>
                    <a
                      href="#/"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      className="position-relative d-flex align-items-center justify-content-center text-white h-5 w-5 rounded briefcase-hover"
                    >
                      <span
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        data-bs-original-title="Move/copy agents to departments"
                        className="agent-assign"
                      >
                        <img src="/assets/briefcase-img.svg" alt="" />
                      </span>
                    </a>
                    <ul className="dropdown-menu scroll-custom rounded shadow-6 p-4 drop-assign">
                      <div className="form-group text-start">
                        <div className="d-flex align-items-center justify-content-between mb-4">
                          <div>
                            <p className="mb-0 text-primary fw-500">Departments</p>
                          </div>
                          <div className="d-flex">
                            <a
                              href="#/"
                              data-bs-toggle="offcanvas"
                              data-bs-target="#offcanvasAddCompany"
                            >
                              Add
                            </a>
                          </div>
                        </div>
                        <div>
                          <div className="mt-3">
                            <div className="d-flex mb-3">
                              <div>
                                <div className="check-box">
                                  <input type="checkbox" id="account" checked="" />
                                  <label className="text-primary mb-0" htmlFor="account" />
                                </div>
                              </div>
                              <div className="d-flex align-items-center">
                                <h6 className="mb-0 ms-1">Accounts</h6>
                              </div>
                            </div>
                            <div className="d-flex mb-3">
                              <div>
                                <div className="check-box">
                                  <input type="checkbox" id="customer-support" checked="" />
                                  <label className="text-primary mb-0" htmlFor="customer-support" />
                                </div>
                              </div>
                              <div className="d-flex align-items-center">
                                <h6 className="mb-0 ms-1">Marketing</h6>
                              </div>
                            </div>
                            <div className="d-flex mb-3">
                              <div>
                                <div className="check-box">
                                  <input type="checkbox" id="escalations" checked="" />
                                  <label className="text-primary mb-0" htmlFor="escalations" />
                                </div>
                              </div>
                              <div className="d-flex align-items-center">
                                <h6 className="mb-0 ms-1">Sales</h6>
                              </div>
                            </div>
                            <div className="d-flex mb-3">
                              <div>
                                <div className="check-box">
                                  <input type="checkbox" id="forerun-group" checked="" />
                                  <label className="text-primary mb-0" htmlFor="forerun-group" />
                                </div>
                              </div>
                              <div className="d-flex align-items-center">
                                <h6 className="mb-0 ms-1">Customer SUpport</h6>
                              </div>
                            </div>
                            <div className="d-flex">
                              <div
                                role="button"
                                className="text-center text-uppercase bg-dark rounded close-btn-img d-flex p-2"
                              >
                                <img src="/assets/tick-small.svg" alt="" />
                              </div>
                              <div
                                role="button"
                                className="ms-2 text-center popover-border text-uppercase bg-white rounded close-group tick-btn-img d-flex p-2"
                                id="close-group"
                              >
                                <img src="/assets/clos-x.svg" alt="" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-4 align-items-center justify-content-end">
                <div className="d-flex gap-2 align-items-center">
                  <label className="switch">
                    <input type="checkbox" checked disabled />
                    <span className="slider num-check round" />
                  </label>
                  <p className="mb-0 d-flex">
                    Active
                    <a
                      data-bs-toggle="tooltip"
                      data-bs-title="Once you disable an agent, he will be unable to access the product but still have the license."
                      href="#/"
                    >
                      <img className="ps-2" src="/assets/info-dark.svg" alt="" />
                    </a>
                  </p>
                </div>
                <div className="dropdown">
                  <a href="#/" className="" data-bs-toggle="dropdown" aria-expanded="false">
                    <img src="/assets/vertical-dot.svg" alt="" />
                  </a>
                  <ul className="dropdown-menu dropdown-menu-group p-1">
                    <li>
                      <a href="#/" className="dropdown-item py-3 px-3">
                        <img className="me-2" src="/assets/user-pic.svg" alt="" />
                        Agent profile
                      </a>
                    </li>
                    <li>
                      <a href="/comm-telephony/edit-an-agent" className="dropdown-item py-3 px-3">
                        <img className="me-2" src="/assets/note-pencil.svg" alt="" />
                        Edit agent
                      </a>
                    </li>
                    <li>
                      <a
                        href="#/"
                        data-bs-toggle="modal"
                        data-bs-target="#deleteAgentModal"
                        className="dropdown-item py-3 px-3"
                      >
                        <img className="me-2" src="/assets/Trash.svg" alt="" />
                        Delete agent
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <AgentUserListingMob
              image="/assets/anne.svg"
              name="Alex Daniel"
              ext="Ext. 1234"
              email="Paige@example.com"
              mob="+12345678312"
            >
              <AgentBadge
                bgColor="pink-lace"
                color="purple-flower"
                title="Product admin"
                size="12px"
                medium="normal"
                tooltipTitle="Product admin: He have the full control over the all applications and its settings. managed by company admin"
              />
            </AgentUserListingMob>
            <AgentUserListingMob
              image="/assets/men.svg"
              name="Anne Teak"
              ext="Ext. 1234"
              email="Paige@example.com"
              mob="+12345678312"
            >
              <AgentBadge
                bgColor="moonraker"
                color="cerulean-blue"
                title="Agent"
                size="12px"
                medium="normal"
              />
            </AgentUserListingMob>
            <AgentUserListingMob
              image="/assets/anne.svg"
              name="Ray Sin"
              ext="Ext. 1234"
              email="Paige@example.com"
              mob="+12345678312"
            >
              <AgentBadge
                bgColor="pale-mauve"
                color="barney"
                title="Supervisor"
                size="12px"
                medium="normal"
              />
            </AgentUserListingMob>
            <AgentUserListingMob
              image="/assets/men.svg"
              name="Anne Teak"
              ext="Ext. 1234"
              email="Paige@example.com"
              mob="+12345678312"
            >
              <AgentBadge
                bgColor="moonraker"
                color="cerulean-blue"
                title="Agent"
                size="12px"
                medium="normal"
              />
            </AgentUserListingMob>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AgentsListMobile;
