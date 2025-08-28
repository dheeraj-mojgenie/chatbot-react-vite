import React from 'react';
import Select2 from '../../../common/components/forms/Select2';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import TicketList from '../../../common/components/common/TicketsListing';
import Select from '../../CommAdminCentre/components/common/Select';

function ResolveCanvas({ show, setIsResolveAndCreateTicket }) {
  if (show) {
    return (
      <>
        <div
          className="offcanvas offcanvas-end resolve-modal show"
          tabIndex="-1"
          id="offcanvasRight"
          aria-labelledby="offcanvasRightLabel"
        >
          <div className="offcanvas-header px-4 pt-4 pb-2">
            <h5 id="offcanvasRightLabel" className="mb-0 fw-medium">
              Resolve & Create Ticket in Support desk
            </h5>
            <button
              type="button"
              className="btn-close text-reset"
              // data-bs-dismiss="offcanvas"
              // aria-label="Close"
              onClick={() => {
                setIsResolveAndCreateTicket({ type: '', isVisible: false });
              }}
            />
          </div>
          <div className="offcanvas-body px-4">
            <div className="d-flex flex-wrap">
              <p className="text-secondary mb-0">
                Choose to either save as a new Support Desk ticket or append it to an existing
                ticket
              </p>
            </div>

            <div className="tab-ticket mt-4">
              <ul
                className="nav nav-pills bg-white mb-3 d-flex align-items-center justify-content-between rounded"
                id="pills-tab-search"
                role="tablist"
              >
                <li className="nav-item new-ticket-mb" role="presentation" style={{ width: '50%' }}>
                  <button
                    className="w-100 px-4 py-12px nav-link nav-resolve-tab btn-new text-primary border-end-0 fw-medium rounded-start active"
                    id="pills-ticket"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-new-ticket-reopen"
                    type="button"
                    role="tab"
                    aria-controls="pills-home"
                    aria-selected="true"
                  >
                    <span>Save as new ticket</span>
                  </button>
                </li>
                <li className="nav-item new-ticket-mb" role="presentation" style={{ width: '50%' }}>
                  <button
                    className="w-100 px-2 py-12px nav-link nav-resolve-tab btn-ext text-primary border-start-0 fw-medium rounded-end"
                    id="pills-profile-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-ext-ticket-reopen"
                    type="button"
                    role="tab"
                    aria-controls="pills-profile"
                    aria-selected="false"
                  >
                    <span className="d-flex align-items-center justify-content-center">
                      Append to existing ticket
                    </span>
                  </button>
                </li>
              </ul>

              <div className="tab-content" id="pills-tabContent">
                <div
                  className="tab-pane fade show active mt-4"
                  id="pills-new-ticket-reopen"
                  role="tabpanel"
                  aria-labelledby="pills-home-tab"
                >
                  <Select
                    label="Select label"
                    id="selectlabel"
                    value="Choose label"
                    onchange={() => {}}
                  />
                  <Select
                    label="Subject"
                    id="Subject"
                    value="Type conversation subject"
                    onchange={() => {}}
                  />

                  <div className="form-group mt-3">
                    <label className="mb-1">Tags</label>
                    <Select2 />
                  </div>
                  <div className="modal-footer d-flex justify-content-start border-0 mt-4">
                    <button
                      type="button"
                      data-bs-dismiss="offcanvas"
                      className="assign-ticket btn bg-black fw-medium fs-14px text-white px-4 py-12px"
                      id="resolveCreate"
                    >
                      Resolve & Create ticket
                    </button>

                    <button
                      type="button"
                      data-bs-dismiss="offcanvas"
                      className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-20px py-10px ms-3"
                      onClick={() => {
                        setIsResolveAndCreateTicket({ type: '', isVisible: false });
                      }}
                    >
                      cancel
                    </button>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-ext-ticket-reopen"
                  role="tabpanel"
                  aria-labelledby="pills-profile-tab"
                >
                  <Select
                    label="Select label"
                    id="selectlabel"
                    value="Choose label"
                    onchange={() => {}}
                  />
                  <div className="mt-3 pe-1 pb-3">
                    <p className="text-secondary mb-2">Select existing tickets to append</p>
                    <div className="ms-auto">
                      <SearchWithBorder
                        placeholderText="Search ticket"
                        onChange={() => {}}
                        clearBtn={() => {}}
                      />
                    </div>
                    {/* <!-- ticket listing --> */}
                    <TicketList
                      ticketNumber="TC1AP9234"
                      userName="Paige Turner"
                      createdDate="20th Jun 2022"
                      dueDate="23rd Jun 2022"
                      priority="low"
                      bg="hawkes-blue"
                      textColor="blue-active"
                      active=""
                    />

                    <TicketList
                      ticketNumber="TC1AP9234"
                      userName="Paige Turner"
                      createdDate="20th Jun 2022"
                      dueDate="23rd Jun 2022"
                      priority="low"
                      bg="moody-blue"
                      textColor="blue-active"
                      active="active"
                    />
                    <TicketList
                      ticketNumber="TC1AP9234"
                      userName="Paige Turner"
                      createdDate="20th Jun 2022"
                      dueDate="23rd Jun 2022"
                      priority="low"
                      bg="hawkes-blue"
                      textColor="blue-active"
                      active=""
                    />
                    {/* <!-- ticket listing --> */}
                  </div>

                  <div className="form-group mt-3">
                    <label className="mb-1">Tags</label>
                    <Select2 />
                  </div>

                  <div className="modal-footer d-flex justify-content-start border-0 mt-4">
                    <button
                      type="button"
                      id="assignTicket"
                      data-bs-dismiss="offcanvas"
                      className="assign-ticket btn bg-black fw-medium fs-14px text-white px-4 py-12px"
                    >
                      Assign to ticket & Resolve
                    </button>

                    <button
                      type="button"
                      data-bs-dismiss="offcanvas"
                      className="assignAgentCancel d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-20px py-10px ms-2 ms-md-3"
                    >
                      cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop fade show" />
      </>
    );
  }
  return null;
}

export default ResolveCanvas;
