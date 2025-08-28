import React from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import Input from '../../../common/components/forms/Input';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';
import SelectRight from './SelectRight';
import TextArea from '../../../common/components/forms/TextArea';

function WidgetModalOnMobileContact({
  showModalMobile,
  formik,
  recaptchaRef,
  setIsCaptchaValidated,
}) {
  return (
    <div
      className={`accordion-body rounded-bottom contact-form ${
        showModalMobile.contactForm ? '' : 'd-none'
      }`}
      id="contact-checkedmob"
    >
      <div className="bg-light-blue-bg px-4 py-3">
        <h6 className="fs-14 fw-500 mt-2">Contact form</h6>
      </div>
      <div className="p-4">
        <Input
          label="Your name"
          id="Yourname"
          placeholder=""
          type="textbox"
          disabled=""
          name="name"
          onChange={formik.handleChange}
          value={formik?.values?.name}
          style={isFormFieldValid(formik, 'name') ? { border: '1px solid red' } : {}}
        />
        {getFormErrorMessage(formik, 'name')}

        <Input
          label="Your email address"
          id="Youremailaddress"
          placeholder=""
          type="email"
          disabled=""
          name="email"
          onChange={formik.handleChange}
          value={formik?.values?.email}
          style={isFormFieldValid(formik, 'email') ? { border: '1px solid red' } : {}}
        />
        {getFormErrorMessage(formik, 'email')}

        <Input
          label="Subject"
          id="Subject"
          placeholder=""
          type="textbox"
          disabled=""
          name="subject"
          onChange={formik.handleChange}
          value={formik?.values?.subject}
          style={isFormFieldValid(formik, 'subject') ? { border: '1px solid red' } : {}}
        />
        {getFormErrorMessage(formik, 'subject')}

        <SelectRight
          label="Ticket type"
          id="ticketType"
          // value="Select ticket type"
          commonId="ticketTypeHidden"
          name="ticketType"
          onChange={formik.handleChange}
          value={formik?.values?.ticketType ? formik?.values?.ticketType : 'Select ticket type'}
          style={isFormFieldValid(formik, 'ticketType') ? { border: '1px solid red' } : {}}
          options={[{ value: 'Low' }]}
        />
        {getFormErrorMessage(formik, 'ticketType')}

        <SelectRight
          label="Priority"
          id="Priority"
          // value="Low"
          commonId="priorityHidden"
          name="priority"
          onChange={formik.handleChange}
          value={formik?.values?.priority ? formik?.values?.priority : 'select'}
          style={isFormFieldValid(formik, 'priority') ? { border: '1px solid red' } : {}}
          options={[]}
        />
        {getFormErrorMessage(formik, 'priority')}

        <TextArea
          label="Description"
          placeholder=""
          rowCount="6"
          name="description"
          onChange={formik.handleChange}
          value={formik?.values?.description}
          style={isFormFieldValid(formik, 'description') ? { border: '1px solid red' } : {}}
        />
        {getFormErrorMessage(formik, 'description')}

        <TextArea
          label="Enter your question"
          placeholder=""
          rowCount="6"
          name="question"
          onChange={formik.handleChange}
          value={formik?.values?.question}
          style={isFormFieldValid(formik, 'question') ? { border: '1px solid red' } : {}}
        />
        {getFormErrorMessage(formik, 'question')}

        <div className="form-group w-100 mt-3" id="referenceNumber">
          <label className="text-primary mb-1"> Reference Number</label>
          <input
            type="text"
            className="form-control bg-white"
            name="referenceNumber"
            onChange={formik.handleChange}
            value={formik?.values?.referenceNumber}
            style={isFormFieldValid(formik, 'referenceNumber') ? { border: '1px solid red' } : {}}
          />
        </div>
        {getFormErrorMessage(formik, 'referenceNumber')}

        <div className="text-center screenshot">
          <button
            className="bg-white border border-bor-dot-blue border-1 text-black mt-4 fw-500 fs-14 rounded p-2"
            type="submit"
            value=""
          >
            <img src="/assets/screenshot-img.svg" alt="" />
            Take screenshot
          </button>
        </div>
        <div className="upload-logo uplod-draft gap-3 rounded mt-4 border-dotted text-center">
          <a
            className="image-upload"
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <label htmlFor="file-input">
              <img src="/assets/upload-arrow.svg" alt="" />
            </label>

            <input className="" id="file-input" type="file" />
          </a>
          <div className="d-flex flex-column gap-2">
            <div className="text-secondary">
              <p className="mb-0 mt-3">
                Click to <span className="text-blue-active">Drag</span> or
                <span className="text-blue-active">Drag and Drop</span>
              </p>
              <p className="mb-0">Maximun file size less tha 4 MB</p>
            </div>
          </div>
        </div>
        <div className="capcha text-center mt-4">
          <div className="g-recaptcha" data-sitekey="6Lel4Z4UAAAAAOa8LO1Q9mqKRUiMYl_00o5mXJrR">
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={process.env.REACT_APP_SITE_KEY}
              onChange={() => {
                setIsCaptchaValidated();
              }}
              type="image"
            />
          </div>
        </div>

        <button
          className="btn btn-primary w-100 mt-4 send-btn bg-dark py-2"
          type="submit"
          value=""
          onClick={(e) => {
            e.preventDefault();
            formik.handleSubmit();
          }}
        >
          SEND
        </button>

        <p className="text-center mt-4 text-dark-blue-bb">
          <span className="powered-label"> Powered by, Gsoftcomm</span>
        </p>
      </div>
    </div>
  );
}

export default WidgetModalOnMobileContact;
