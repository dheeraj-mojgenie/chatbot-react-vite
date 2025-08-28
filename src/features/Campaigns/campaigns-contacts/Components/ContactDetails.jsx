import React from 'react';
import { Tooltip } from 'react-tooltip';

function ContactDetails({
  formik,
  detailsId,
  contactDetails,
  includedData,
  countryName,
  setActivePage,
  setShowModal,
  setEditId,
}) {
  return (
    <div className="bg-white rounded shadow-2 p-4 h-100 scroll-custom">
      <div className="p-0 d-flex justify-content-between align-items-center">
        <div className="d-flex gap-2 left-mob vendor-left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4 align-items-center">
          <a
            className="bg-dark-gray-color left-widget d-none d-lg-flex d-flex align-items-center justify-content-center custom__back"
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              setActivePage('contacts');
            }}
          >
            <img src="/assets/leftback.svg" alt="" />
          </a>
          <div>
            <h5 className="fs-16px fw-500 d-flex gap-2 mb-4 mb-md-0">
              <a
                className="d-block d-lg-none"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('contacts');
                }}
              >
                <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
              </a>
              Contact details -{' '}
              <span className="text-sky-dark-blue">{contactDetails?.firstName || '_'}</span>
            </h5>
          </div>
        </div>
      </div>
      <div>
        <div className="bg-light-blue2 rounded p-4">
          <div className="row">
            <div className="col-sm-6">
              <div className="row">
                <div className="col-sm-6">
                  <div className="d-flex gap-3 flex-column flex-sm-row align-items-center">
                    <div>
                      <img src="/campaign/campaign-contact-profile-icon.svg" alt="" />
                    </div>
                    <div>
                      <h6>{contactDetails?.firstName || '_'}</h6>
                      <p className="mb-0">{contactDetails?.companyName || '_'}</p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div>
                    <p className="mb-1">
                      <img src="/assets/email.svg" alt="" />
                      <a href={includedData?.emailAttributes?.email}>
                        {includedData?.emailAttributes?.email || '_'}
                      </a>
                    </p>
                    <p className="mb-0">
                      <img src="/assets/call_outcomin.svg" alt="" />
                      <a
                        href="#/"
                        className="text-secondary"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        {' '}
                        {includedData?.phoneAttributes?.phoneCountryId
                          ? `+${includedData?.phoneAttributes?.phoneCountryId}`
                          : '_'}{' '}
                        {includedData?.phoneAttributes?.phone
                          ? includedData?.phoneAttributes?.phone
                          : '_'}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="row h-100 align-items-sm-start align-items-center">
                <div className="col-6">
                  <p className="m-0 fw-500 text-start text-sm-center">{countryName || '_'}</p>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center justify-content-end h-100">
                    <div className="d-flex gap-3 justify-content-center mt-3 mt-sm-0 bg-white shadow-2 rounded-5 px-3 py-1">
                      <a
                        className="row-action-caller p-1"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowModal({
                            isVisible: true,
                            type: 'move-telephony-contact',
                            flag: 'telephony-contact',
                            id: detailsId,
                            name: contactDetails?.firstName,
                          });
                          formik.setFieldValue('moveContactId', contactDetails?.contact_list_id);
                        }}
                      >
                        <div data-tooltip-id="tooltip-swap-options">
                          <img src="/assets/swap.svg" alt="" />
                        </div>
                        <Tooltip id="tooltip-swap-options" content="Move contact" place="top" />
                      </a>
                      <a
                        className="row-action-caller p-1"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                          setEditId(detailsId);
                          setActivePage('editContact');
                          setShowModal({
                            isVisible: true,
                            type: 'edit-contact',
                            id: detailsId,
                          });
                        }}
                      >
                        <div data-tooltip-id="tooltip-edit-options">
                          <img src="/assets/edit-voice.svg" alt="" />
                        </div>
                        <Tooltip id="tooltip-edit-options" content="Edit contact" place="top" />
                      </a>
                      <a
                        className="row-action-caller p-1"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowModal({
                            isVisible: true,
                            type: 'delete-telephony-contact',
                            flag: 'telephony-contact',
                            id: detailsId,
                            name: contactDetails?.first_name,
                          });
                        }}
                      >
                        <div data-tooltip-id="tooltip-deleting-options">
                          <img src="/assets/delete-voice.svg" alt="" />
                        </div>
                        <Tooltip id="tooltip-deleting-options" content="Delete" place="top" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shadow-11 rounded p-4 mt-4">
        <div id="visibleText">
          <h6 className="mb-3 fs-14px text-primary fw-500 mt-2">Basic details</h6>
          <div className="row">
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">First Name</p>
              <p className="text-primary fw-500">{contactDetails?.firstName || '_'}</p>
            </div>
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">Middle Name </p>
              <p className="text-primary fw-500">{contactDetails?.middleName || '_'}</p>
            </div>
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">Last Name</p>
              <p className="text-primary fw-500">{contactDetails?.lastName || '_'}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">Phone Number</p>
              <p className="text-primary fw-500">{includedData?.phoneAttributes?.phone || '_'}</p>
            </div>
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">Email</p>
              <a href="mailto:JohnD@company.com" className="text-darker-blue">
                {includedData?.emailAttributes?.email || '_'}
              </a>
            </div>
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">Company Name</p>
              <p className="text-primary fw-500">{contactDetails?.companyName || '_'}</p>
            </div>
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">Country</p>
              <p className="text-primary fw-500">{countryName || '_'}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">Website</p>
              <p className="text-primary fw-500">{contactDetails?.websiteUrl || '_'}</p>
            </div>
            <div className="col-sm-3">
              <p className="mb-1 text-secondary">Zip Code</p>
              <a
                href="#/"
                className="text-darker-blue"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                {contactDetails?.zipcode || '_'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactDetails;
