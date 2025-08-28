import React, { useState } from 'react';
import Input from '../../../common/components/forms/Input';
import CheckboxTick from '../../../common/components/forms/CheckBoxTick';

function ContactForm({ show, setShowDeleteWidgetModal, setSelectedFormType, selectedFormType }) {
  const [formType, setFormType] = useState({
    isSimpleContactForm: true,
    isFormWithTicketFields: false,
  });

  if (show) {
    return (
      <div className="form-type">
        <div className="">
          <h6 className="fs-14 mt-4 fw-500">Select form type</h6>
        </div>
        <div className="row">
          <div className="col-lg-6 col-sm-6 mt-4">
            <div className="custom-input-item form-check shadow-10 cursor-pointer border rounded d-flex gap-3 px-4 py-4 simple-form-height">
              <input
                className="form-check-input gs-radio ms-0"
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefault1"
                onChange={() => {
                  setFormType({
                    isSimpleContactForm: true,
                    isFormWithTicketFields: false,
                  });
                }}
                checked={formType?.isSimpleContactForm}
              />
              <label className="form-check-label d-flex flex-column" htmlFor="flexRadioDefault1">
                <h6 className="fw-bold fs-14 text-primary">Simple contact form</h6>
                <p className="text-primary mb-0">
                  Your customers can describe the problem, with their name and email. Other ticket
                  fields will not appear.
                </p>
              </label>
            </div>
          </div>
          <div className="col-lg-6 col-sm-6 mt-4">
            <div className="custom-input-item form-check shadow-10 border border-blue-active cursor-pointer rounded d-flex gap-3 px-4 py-4 simple-form-height">
              <input
                className="form-check-input gs-radio ms-0"
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefault2"
                checked={formType?.isFormWithTicketFields}
                onChange={() => {
                  setFormType({
                    isSimpleContactForm: false,
                    isFormWithTicketFields: true,
                  });
                }}
              />
              <label className="form-check-label d-flex flex-column" htmlFor="flexRadioDefault2">
                <div className="">
                  <h6 className="fw-bold fs-14 text-primary">Form with ticket fields</h6>
                  <p className="text-primary mb-0">
                    Fields you&apos;ve chosen to display for customers in{' '}
                    <a
                      href="/#"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      Admin Ticket
                    </a>{' '}
                    fields will show up.
                  </p>
                </div>
              </label>
            </div>
          </div>
          <div className="ticket-items">
            <div
              className={`col-lg-6 col-md-12 mt-4 ${
                formType?.isFormWithTicketFields ? '' : 'd-none'
              }`}
            >
              <label className="text-primary mb-1" htmlFor="selectTicketType">
                Select form type
              </label>

              <select
                className="form-control form-select bg-white"
                id="selectTicketType"
                value="select"
                onChange={(e) => {
                  const key = e.target.value;
                  setSelectedFormType((prevState) => ({
                    ...prevState,
                    [key]: true,
                  }));
                }}
              >
                <option value="select">Select form type</option>
                <option value="raiseAnIssue">Raise an Issue</option>
                <option value="statusEnquiry">Status Enquiry</option>
                <option value="askAQuestion">Ask a Question</option>
              </select>
            </div>

            <div className="col-lg-6 col-md-12">
              <ul className="sortable-list">
                <li
                  id="raiseIssue"
                  draggable="true"
                  className={`${
                    selectedFormType?.raiseAnIssue ? '' : 'd-none'
                  } visible-length d-flex justify-content-between shadow-10 rounded mt-4 p-3 item`}
                >
                  <div className="d-flex gap-2 align-items-center">
                    <img src="/assets/drag-icon.svg" alt="" />
                    <h6 className="mb-0">Raise an Issue</h6>
                  </div>

                  <div>
                    <a
                      href="/#"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowDeleteWidgetModal({ show: true, type: 'raiseAnIssue' });
                      }}
                    >
                      <img src="/assets/Trash.svg" alt="" />
                    </a>
                  </div>
                </li>

                <li
                  id="statusEnquiry"
                  draggable="true"
                  className={`${
                    selectedFormType?.statusEnquiry ? '' : 'd-none'
                  } visible-length d-flex justify-content-between shadow-10 rounded mt-4 p-3 item`}
                >
                  <div className="d-flex gap-2 align-items-center">
                    <img src="/assets/drag-icon.svg" alt="" />
                    <h6 className="mb-0">Status Enquiry</h6>
                  </div>
                  <div>
                    <a
                      href="/#"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowDeleteWidgetModal({ show: true, type: 'statusEnquiry' });
                      }}
                    >
                      <img src="/assets/Trash.svg" alt="" />
                    </a>
                  </div>
                </li>

                <li
                  id="askQuestion"
                  draggable="true"
                  className={`${
                    selectedFormType?.askAQuestion ? '' : 'd-none'
                  } visible-length d-flex justify-content-between shadow-10 rounded mt-4 p-3 item`}
                >
                  <div className="d-flex gap-2 align-items-center">
                    <img src="/assets/drag-icon.svg" alt="" />
                    <h6 className="mb-0">Ask a Question</h6>
                  </div>
                  <div>
                    <a
                      href="/#"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowDeleteWidgetModal({ show: true, type: 'askAQuestion' });
                      }}
                    >
                      <img src="/assets/Trash.svg" alt="" />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-6 col-sm-6 mt-4">
            <Input
              label="Form header"
              id="Formheader"
              placeholder=""
              type="textbox"
              disabled=""
              value="Contact us"
              onChange={() => {}}
            />
          </div>
          <div className="col-lg-6 col-sm-6 mt-4">
            <Input
              label="Form submit button"
              id="Formsubmitbutton"
              placeholder=""
              type="textbox"
              disabled=""
              value="Send"
              onChange={() => {}}
            />
          </div>
          <div className="col-lg-6 col-sm-6 mt-4">
            <Input
              label="Form confirmation message"
              id="Formconfirmationmessage"
              placeholder=""
              type="textbox"
              disabled=""
              value="Thank you!. We will reach you shortly."
              onChange={() => {}}
            />
          </div>
          <div className="col-lg-6" />
          <div className="col-lg-6 col-sm-12 mt-4">
            <div className="mt-30">
              <CheckboxTick checkid="" title="Allow customers to attach files" />
            </div>
            <div className="mt-30">
              <CheckboxTick
                checkid="screenshotallow"
                title="Allow customers to attach a screenshot"
              />
            </div>
            <div className="mt-30">
              <CheckboxTick checkid="" title="Enable captcha to prevent spam" />
            </div>
          </div>
          <div className="col-lg-6" />
        </div>
      </div>
    );
  }
  return <div />;
}

export default ContactForm;
