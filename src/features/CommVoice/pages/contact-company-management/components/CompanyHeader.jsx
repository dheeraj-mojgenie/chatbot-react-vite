import React from 'react';
import { Link } from 'react-router-dom';

function CompanyHeader({ companyProfile, setIsModalOpen }) {
  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="p-23px w-100 d-flex align-items-start company-profile flex-wrap">
          <div className="col-lg-1 col-sm-1 col-2">
            <Link
              to="/comm-telephony/contact-company-management"
              className="agent-back-btn d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded fw-semibold  "
            >
              <img src="/assets/leftback.svg" alt="" />
            </Link>
          </div>
          <div className="col-lg-8 col-sm-11 col-10">
            <div className="d-flex align-items-start gap-4">
              <div className="position-relative">
                <img className="position-relative" src="/assets/company-logo.svg" alt="" />
                <a href="#/" className="d-none d-lg-block" onClick={(e) => e.preventDefault()}>
                  <img
                    className="position-absolute bottom-0 start-50 translate-middle-y camera-profile"
                    src="/assets/camera-upload.svg"
                    alt=""
                  />
                </a>
              </div>
              <div className="d-flex gap-lg-5 gap-sm-5 gap-3 flex-lg-row flex-md-row flex-xl-row flex-sm-row flex-column">
                <div className="d-flex flex-column">
                  <p className="mb-0 text-primary fw-bolder fs-18px">
                    {companyProfile?.attributes?.name}
                  </p>
                  <p className="mb-0 text-primary fs-13px">{companyProfile?.countrieName}</p>
                </div>
                <div>
                  <div className="d-flex flex-column">
                    <p className="mb-0 text-primary fw-medium fs-13px">
                      {companyProfile?.attributes?.email}
                    </p>
                    <p className="mb-0 text-secondary fs-13px">{companyProfile?.countrieName}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="d-none d-lg-block">
              <div className="d-flex mt-4 gap-4">
                <div>
                  <a
                    href="#/"
                    className="blue-btn d-flex align-items-center  px-sm-5 px-10px px-lg-4 py-12px rounded border border-blue-active"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsModalOpen({
                        isVisible: true,
                        type: 'edit-company',
                        id: companyProfile?.id,
                        data: companyProfile,
                      });
                    }}
                  >
                    <i className="me-2">
                      <span>
                        <img src="/assets/pencil-blue.svg" alt="# " />
                      </span>
                    </i>
                    <span>Edit</span>
                  </a>
                </div>
                <div>
                  <button
                    type="button"
                    className="blue-btn d-flex align-items-center  px-sm-5 px-10px px-lg-4 py-12px rounded border border-blue-active"
                    onClick={(e) => e.preventDefault()}
                    disabled
                  >
                    <i className="me-2">
                      <span>
                        <img src="/assets/chat-blue.svg" alt="# " />
                      </span>
                    </i>
                    <span>Send SMS</span>
                  </button>
                </div>
                <div>
                  <button
                    type="button"
                    href="/#"
                    className="d-flex align-items-center text-grey-goose px-sm-5 px-10px px-lg-4 py-12px rounded delete-profile bg-transparent"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsModalOpen({
                        isVisible: true,
                        type: 'delete-company',
                        id: companyProfile?.id,
                        title: companyProfile?.attributes?.name || 'Company',
                      });
                    }}
                    disabled
                  >
                    <i className="me-2">
                      <span>
                        <img src="/assets/trash-grey.svg" alt="# " />
                      </span>
                    </i>
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 d-none d-lg-block">
            <img className="img-fluid" src="/assets/profile-bg.svg" alt="" />
          </div>

          <div className="d-flex d-block d-lg-none mt-4  gap-3">
            <div>
              <a
                href="/#"
                className="blue-btn d-flex align-items-center  px-sm-5 px-10px px-lg-4 py-12px rounded border border-blue-active"
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen({
                    isVisible: true,
                    type: 'edit-company',
                    id: companyProfile?.id,
                    data: companyProfile,
                  });
                }}
              >
                <i className="me-2">
                  <span>
                    <img src="/assets/pencil-blue.svg" alt="# " />
                  </span>
                </i>
                <span>Edit</span>
              </a>
            </div>
            <div>
              <button
                type="button"
                className="blue-btn d-flex align-items-center  px-sm-5 px-10px px-lg-4 py-12px rounded border border-blue-active"
                onClick={(e) => e.preventDefault()}
                disabled
              >
                <i className="me-2">
                  <span>
                    <img src="/assets/chat-blue.svg" alt="# " />
                  </span>
                </i>
                <span>Send SMS</span>
              </button>
            </div>
            <div>
              <button
                type="button"
                className="d-flex align-items-center text-grey-goose px-sm-5 px-10px px-lg-4 py-12px rounded delete-profile bg-transparent"
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen({
                    isVisible: true,
                    type: 'delete-company',
                    id: companyProfile?.id,
                    title: companyProfile?.attributes?.name || 'Company',
                  });
                }}
                disabled
              >
                <i className="me-2">
                  <span>
                    <img src="/assets/trash-grey.svg" alt="# " />
                  </span>
                </i>
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyHeader;
