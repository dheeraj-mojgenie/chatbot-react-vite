import React, { useEffect, useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { useFormik } from 'formik';
import Input from '../../../common/components/forms/Input';
import TextArea from '../../../common/components/forms/TextArea';

import { getFormErrorMessage, isFormFieldValid, scrollToTop } from '../../../common/helpers/utils';
import '../../../styles/formvalidation.css';

function ContactUs({ show, onClose }) {
  const recaptchaRef = useRef(null);
  const targetDivRef = useRef(null);

  const [isCaptchaValidated, setIsCaptchaValidated] = useState(false);

  useEffect(() => {}, [isCaptchaValidated]);

  const validate = (data) => {
    const errors = {};

    if (!data.name) {
      errors.name = 'name is required';
    }

    if (!data.email) {
      errors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.email)) {
      errors.email = 'Email is invalid';
    }

    if (!data.subject) {
      errors.subject = 'subject is required';
    }

    if (!data.description) {
      errors.description = 'description is required';
    }

    scrollToTop(errors, targetDivRef);
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      subject: '',
      description: '',
    },
    validate,
    onSubmit: () => {
      // callBack('Created', 'created');
    },
  });

  if (show) {
    return (
      <div className="accordion-body rounded-bottom p-0  contact-icon-sec" ref={targetDivRef}>
        <div className="d-flex bg-ash-blue-mix justify-content-between p-3 align-items-center">
          <div className="d-flex align-items-center gap-2">
            <div className="bg-ash-blue-mix-opa-low p-1 rounded contact-back" onClick={onClose} style={{ cursor: 'pointer' }}>
              <img src="/assets/ArrowLeft.svg" alt="" />
            </div>
            <div className="">
              <img src="/assets/EnvelopeSimpleOpen.svg" alt="" />
            </div>
            <div className="">
              <p className="text-white fw-500 mb-0">Sample article</p>
            </div>
          </div>
        </div>

        <div className="p-3">
          <h6 className="fs-14 fw-500 mt-2">Contact us</h6>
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
          <div className="text-center">
            <button className="bg-white border border-bor-dot-blue border-1 text-black mt-4 fw-500 fs-14 rounded p-2 w-100" type="submit" value="">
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

              <input className="d-none" id="file-input" type="file" onChange={() => {}} />
            </a>
            <div className="d-flex flex-column gap-2">
              <div className="text-secondary">
                <p className="mb-0 mt-3">
                  Click to
                  <span className="text-blue-active">Drag</span> or
                  <span className="text-blue-active">Drag and Drop</span>
                </p>
                <p className="mb-0">Maximun file size less tha 4 MB</p>
              </div>
            </div>
          </div>
          <div className="capcha text-center mt-4">
            <div className="g-recaptcha" data-sitekey="6Lel4Z4UAAAAAOa8LO1Q9mqKRUiMYl_00o5mXJrR" />
          </div>

          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={process.env.REACT_APP_SITE_KEY}
            onChange={() => {
              setIsCaptchaValidated();
            }}
            type="image"
          />

          <button
            className="btn btn-primary w-100 mt-4 p-2 send btn-blue-hover"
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
            <span className="powered-label">Powered by, Gsoftcomm</span>
          </p>
        </div>
      </div>
    );
  }
  return <div />;
}

export default ContactUs;
