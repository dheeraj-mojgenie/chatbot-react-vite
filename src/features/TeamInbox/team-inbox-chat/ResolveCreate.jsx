import React from 'react';
import TicketList from '../../../common/components/common/TicketsListing';
import ButtonWhiteModalCancel from '../../../common/components/buttons/ButtonWhiteModalCancel';

function ResolveCreate() {
  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex={-1}
      id="offcanvasRight"
      aria-labelledby="offcanvasRightLabel"
    >
      <div className="offcanvas-header">
        <h5 id="offcanvasRightLabel">Offcanvas right</h5>
        <button
          type="button"
          className="btn-close text-reset"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>
      <div className="offcanvas-body">
        <div>
          <div className="modal-content p-3">
            {/* Modal Header */}
            <div className="modal-header border-0">
              <h4 className="modal-title fw-500 text-primary fs-18px">
                Resolve &amp; Create Ticket in Support desk
              </h4>
              <a href="/#" type="button" className="btn-close" data-bs-dismiss="modal" />
            </div>
            {/* Modal body */}
            <div className="modal-body">
              <div className="d-flex flex-wrap">
                <p className="text-secondary">
                  Choose to either save as a new Support Desk ticket or append it to an existing
                  ticket
                </p>
              </div>
              <select label="Select label" id="selectlabel" value="Choose label">
                Save as new ticket Append to existing ticket
              </select>
              <div className="form-group mt-3">
                <label className="mb-1">Tags</label>
                <select2 />
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="pills-ext-ticket-reopen"
              role="tabpanel"
              aria-labelledby="pills-profile-tab"
            >
              <div className="existing-tickets scroll-custom pe-1 pb-3">
                <p className="text-secondary fs-12px mb-0">Select existing tickets to append</p>
                {/* ticket listing */}
                <TicketList
                  ticketnumber="TC1AP9234"
                  username="Paige Turner"
                  createddate="20th Jun 2022"
                  duedate="23rd Jun 2022"
                  priority="low"
                  bg="hawkes-blue"
                  textcolor="slate-blue"
                  active
                >
                  <TicketList
                    ticketnumber="TC1AP9234"
                    username="Paige Turner"
                    createddate="20th Jun 2022"
                    duedate="23rd Jun 2022"
                    priority="low"
                    bg="moody-blue"
                    textcolor="white"
                    active="active"
                  >
                    <TicketList
                      ticketnumber="TC1AP9234"
                      username="Paige Turner"
                      createddate="20th Jun 2022"
                      duedate="23rd Jun 2022"
                      priority="low"
                      bg="hawkes-blue"
                      textcolor="slate-blue"
                      active
                    >
                      {/* ticket listing */}
                    </TicketList>
                  </TicketList>
                </TicketList>
              </div>
              <div className="form-group mt-3">
                <label className="mb-1">Tags</label>
                <select2 />
              </div>
            </div>
          </div>
          {/* Modal footer */}
          <div className="modal-footer d-flex justify-content-start border-0">
            {/* <ButtonBlack onClick="focusIn()" text="Save" />  */}
            <button
              type="button"
              data-bs-dismiss="modal"
              id="assignTicket"
              className="assign-ticket btn bg-black fw-medium fs-14px text-white px-4 py-12px"
            >
              Save
            </button>
            <ButtonWhiteModalCancel text="cancel" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResolveCreate;
