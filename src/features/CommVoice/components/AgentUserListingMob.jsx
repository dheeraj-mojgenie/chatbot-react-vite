import React from 'react';

function AgentUserListingMob({ image, name, ext, email, mob, children }) {
  return (
    <div className="agent-table-row bg-white shadow-deep rounded mb-3 p-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <div className="d-flex  align-items-center gap-3">
            <div
              role="button"
              className="user-profile-icon bg-gray-blue d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded-circle fw-semibold"
            >
              <img src={image} alt="" />
              <img src="/assets/selected-img.svg" alt="" style={{ display: 'none' }} />
            </div>
            <div className="d-flex flex-column justify-content-start">
              <a href="/comm-telephony/agent-profile" className="text-primary fw-medium">
                {name}
              </a>
              <div className="text-secondary">{ext}</div>
            </div>
          </div>
        </div>

        <div>{children}</div>
      </div>

      <div className="d-flex  align-items-center justify-content-between mb-3">
        <div>
          <div className="d-flex flex-column ">
            <div>
              <a className="text-blue-active fw-normal" href="#/">
                {email}
              </a>
            </div>
            <div>
              <span className="text-secondary">{mob}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="dropdown">
            <a href="#/" data-bs-toggle="dropdown">
              <span
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                data-bs-title="Assign agent to departments"
                className=" d-flex align-items-center justify-content-center text-white h-5 w-5 briefcase-hover rounded"
              >
                <img src="/assets/briefcase-img.svg" alt="" />
              </span>
              <ul className="dropdown-menu scroll-custom rounded shadow-6 p-4 drop-assign">
                <div className="form-group text-start">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                      <p className="mb-0">Departments</p>
                    </div>
                    <div className="d-flex">
                      <a data-bs-toggle="offcanvas" data-bs-target="#offcanvasAddCompany" href="#/">
                        Add
                      </a>
                    </div>
                  </div>

                  <div>
                    <div className="mt-3">
                      <div className="d-flex mb-3">
                        <div>
                          <input type="checkbox" id="customer-support" title="" />
                        </div>
                        <div className="d-flex align-items-center">
                          <h6 className="mb-0 ms-1">Accounts</h6>
                        </div>
                      </div>
                      <div className="d-flex mb-3">
                        <div>
                          <input type="checkbox" id="customer-support" title="" />
                        </div>
                        <div className="d-flex align-items-center">
                          <h6 className="mb-0 ms-1">Marketing</h6>
                        </div>
                      </div>

                      <div className="d-flex mb-3">
                        <div>
                          <input type="checkbox" id="escalations" title="" />
                        </div>
                        <div className="d-flex align-items-center">
                          <h6 className="mb-0 ms-1">Sales</h6>
                        </div>
                      </div>
                      <div className="d-flex mb-3">
                        <div>
                          <input type="checkbox" id="forerun-group" title="" />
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
            </a>
          </div>
        </div>
      </div>

      <div className="d-flex gap-4 align-items-center justify-content-end">
        <div className="d-flex gap-2 align-items-center">
          <label className="switch">
            <input type="checkbox" checked />
            <span className="slider num-check round" />
          </label>
          <p className="mb-0">
            Active
            <a
              data-bs-toggle="tooltip"
              data-bs-title="Once you disable an agent, he will be unable to access the product but still have the license."
              href="#/"
            >
              <img className="ps-2" src="/assets/Info-dark.svg" alt="Info" />
            </a>
          </p>
        </div>

        <div className="dropdown">
          <a href="#/" className="" data-bs-toggle="dropdown" aria-expanded="false">
            <img src="/assets/vertical-dot.svg" alt="Vertical Dot" />
          </a>

          <ul className="dropdown-menu dropdown-menu-group p-1">
            <li>
              <a href="/comm-telephony/agent-profile" className="dropdown-item py-3 px-3">
                <img className="me-2" src="/assets/user-pic.svg" alt="User" />
                Agent profile
              </a>
            </li>
            <li>
              <a href="/comm-telephony/edit-an-agent" className="dropdown-item py-3 px-3">
                <img className="me-2" src="/assets/note-pencil.svg" alt="Note Pencil" />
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
                <img className="me-2" src="/assets/Trash.svg" alt="Trash" />
                Delete agent
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AgentUserListingMob;
