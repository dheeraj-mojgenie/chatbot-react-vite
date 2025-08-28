import React from 'react';

function ContactCompanyManagementHeader({ setIsMobileCompaniesList, isMobileCompaniesList }) {
  return (
    <div id="headerVoice" className={`${isMobileCompaniesList ? 'd-none' : ''}`}>
      <div className="col-lg-12">
        <div className="bg-white rounded p-4 pb-0 w-100">
          <div className="row align-items-center">
            <div className="col-lg-8 col-sm-12">
              <div className="d-flex justify-content-between">
                <div className="d-flex flex-column">
                  <h4 className="fs-16px text-primary fw-medium">All Contacts</h4>
                  <div className="text-secondary fs-13px mb-0">
                    List of all the contacts, by groups and create or import contacts.
                  </div>
                </div>
                <div id="mobileCompany" className="d-flex align-items-center d-block d-lg-none">
                  <a
                    href="/#"
                    className="bg-white border d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded fw-semibold"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMobileCompaniesList(true);
                    }}
                  >
                    <img src="/assets/mobile-company.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-sm-12 d-none">
              <div className="d-flex gap-3 align-items-center float-start float-lg-end mt-4 contact-btns mt-lg-0">
                <button
                  type="button"
                  className="bg-black d-flex align-items-center text-white px-sm-5 px-10px px-lg-4 py-12px rounded call-button call-widget-button"
                >
                  <i className="me-2">
                    <span>
                      <img src="/assets/call-white-icon.svg" alt="# " />
                    </span>
                  </i>
                  <span>Call</span>
                </button>
                <button
                  type="button"
                  className="bg-black d-flex align-items-center text-white px-sm-5 px-10px px-lg-4 py-12px rounded call-button call-waiting-widget-button d-none"
                >
                  <i className="me-2">
                    <span>
                      <img src="/assets/call-white-icon.svg" alt="# " />
                    </span>
                  </i>
                  <span>Call</span>
                </button>
                <a
                  href="/#"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasSms"
                  aria-controls="offcanvasSms"
                  className="bg-black d-flex align-items-center text-white px-sm-5 px-10px px-lg-4 py-12px rounded"
                >
                  <i className="me-2">
                    <span>
                      <img src="/assets/sms-white.svg" alt="# " />
                    </span>
                  </i>
                  <span>SMS</span>
                </a>
                <a
                  href="/#"
                  className="blue-btn d-flex align-items-center px-sm-5 px-10px px-lg-4 py-12px rounded border border-blue-active fw-bolder"
                >
                  <i className="me-2">
                    <span>
                      <img src="/assets/campaign-blue.svg" alt="# " />
                    </span>
                  </i>
                  <span>Campaigns</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactCompanyManagementHeader;
