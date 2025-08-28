import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function DepartmentsHeader({ setIsMobileDepartmentPage, isMobileMode }) {
  const navigate = useNavigate();
  const MobileMode = window?.innerWidth <= 991 ? isMobileMode : false;

  return (
    <div id="headerVoice" className={`${MobileMode ? 'd-none' : ''}`}>
      <div className="col-lg-12">
        <div className="bg-white rounded p-3 pb-0 w-100">
          <div className="row">
            <div className="col-lg-8 col-sm-12">
              <div className="d-flex justify-content-between">
                <div className="d-flex gap-2 left-mob">
                  <div
                    className="bg-dark-gray-color left-widget d-none d-lg-block"
                    onClick={(e) => {
                      e.preventDefault();
                      if (window?.innerWidth <= 991) {
                        setIsMobileDepartmentPage(true);
                      } else {
                        navigate(-1);
                      }
                    }}
                  >
                    <Link
                      to="#/"
                      className="d-flex justify-content-center"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <img src="/assets/leftback.svg" alt="" />
                    </Link>
                  </div>
                  <div>
                    <h5 className="fs-16px fw-500 d-flex gap-3">
                      <Link
                        to="#/"
                        className="d-block d-lg-none"
                        onClick={(e) => {
                          e.preventDefault();
                          if (window?.innerWidth <= 991) {
                            setIsMobileDepartmentPage(true);
                          } else {
                            navigate(-1);
                          }
                        }}
                      >
                        <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                      </Link>{' '}
                      Agents and Departments
                    </h5>
                    <p className="text-secondary">Manage agents based on their departments</p>
                  </div>
                </div>
                <div
                  className="d-flex align-items-center d-block d-lg-none"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileDepartmentPage(true);
                  }}
                >
                  <a
                    href="#/"
                    className="bg-white border d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded fw-semibold"
                  >
                    <img src="/assets/mobile-company.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-sm-12 d-none">
              <div className="d-flex gap-3 align-items-center float-start float-lg-end mt-4 contact-btns mt-lg-0">
                <a
                  data-bs-toggle="collapse"
                  href="#startCalling"
                  className="bg-black d-flex align-items-center text-white px-sm-5 px-10px px-lg-4 py-12px rounded call-button"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <i className="me-2">
                    <span>
                      <img src="/assets/call-white-icon.svg" alt="# " />
                    </span>
                  </i>
                  <span>Call</span>
                </a>
                <a
                  href="#/"
                  className="bg-black d-flex align-items-center text-white px-sm-5 px-10px px-lg-4 py-12px rounded"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <i className="me-2">
                    <span>
                      <img src="/assets/sms-white.svg" alt="# " />
                    </span>
                  </i>
                  <span>SMS</span>
                </a>
                <a
                  href="#/"
                  className="blue-btn d-flex align-items-center px-sm-5 px-10px px-lg-4 py-12px rounded border border-blue-active fw-bolder"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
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

export default DepartmentsHeader;
