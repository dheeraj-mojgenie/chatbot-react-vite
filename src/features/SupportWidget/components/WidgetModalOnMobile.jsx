import React, { useEffect, useRef, useState } from 'react';
import { useFormik } from 'formik';
import ModalMobile from '../../../common/components/modals/ModalMobile';
import ModalClose from '../../../common/components/modals/ModalClose';
import Input from '../../../common/components/forms/Input';
import TextArea from '../../../common/components/forms/TextArea';
import WidgetModalOnMobileContact from './WidgetModalOnMobileContact';
import WidgetModalOnMobileArtilcleDetails from './WidgetModalOnMobileArtilcleDetails';
import WidgetModalOnMobileArtcles from './WidgetModalOnMobileArtcles';

function WidgetModalOnMobile() {
  const recaptchaRef = useRef(null);
  const [isCaptchaValidated, setIsCaptchaValidated] = useState(false);
  const [showModalMobile, setShowModalMobile] = useState({
    articleListing: true,
    articleDetails: false,
    contactForm: false,
    preview: false,
  });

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

    if (!data.question) {
      errors.question = 'question is required';
    }

    if (!data.ticketType) {
      errors.ticketType = 'ticket type is required';
    }

    if (!data.priority) {
      errors.priority = 'priority is required';
    }

    if (!data.referenceNumber) {
      errors.referenceNumber = 'reference number is required';
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      subject: '',
      description: '',
      question: '',
      referenceNumber: '',
      ticketType: '',
      priority: '',
    },
    validate,
    onSubmit: () => {
      // callBack('Created', 'created');
    },
  });

  useEffect(() => {}, [isCaptchaValidated]);

  return (
    <ModalMobile width="429px" id="widgetmodalmob">
      <div className="d-flex justify-content-between px-3 pt-4 bg-white">
        <p className="fs-17px text-primary fw-medium mb-24px">Preview</p>
        <ModalClose />
      </div>
      <div className="bg-tranparent rounded-top border-0 fs-12px">
        <div className="border-0 shadow-8 rounded-bottom bg-white">
          <div className="change d-flex align-items-center p-3 py-4 fs-12px shadow-8 bg-blue-lotus rounded-top">
            <div id="heading">
              <div className="d-flex align-items-center text-white justify-content-center gap-3">
                <img src="/assets/headphone.svg" alt="" />
                <div className="d-flex flex-column">
                  <span className="text-white fs-16px">Your Support Assistant</span>
                  <span className="font-13 text-white-smoke opacity-75">How can we help?</span>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-wrap-right scroll-custom">
            <div className="rounded-bottom">
              {/* <!-- contact start --> */}
              <WidgetModalOnMobileContact
                showModalMobile={showModalMobile}
                formik={formik}
                recaptchaRef={recaptchaRef}
                setIsCaptchaValidated={setIsCaptchaValidated}
              />
              {/* <!-- Contact end --> */}

              {/* <!-- articles --> */}
              <WidgetModalOnMobileArtcles
                setShowModalMobile={setShowModalMobile}
                showModalMobile={showModalMobile}
              />
              {/* <!-- article detail --> */}
              <WidgetModalOnMobileArtilcleDetails showModalMobile={showModalMobile} />
              {/* <!-- article detail end --> */}

              {/* <!-- contact article --> */}
              <div
                className={`accordion-body rounded-bottom p-0 contact-icon-sec   ${
                  showModalMobile.preview ? '' : 'd-none'
                }`}
              >
                <div className="d-flex bg-ash-blue-mix justify-content-between p-3 align-items-center">
                  <div className="d-flex align-items-center gap-2">
                    <div className="bg-ash-blue-mix-opa-low p-1 rounded contact-back">
                      <img src="/assets/ArrowLeft.svg" alt="" />
                    </div>
                    <div className="">
                      <img src="/assets/EnvelopeSimpleOpen.svg" alt="" />
                    </div>
                    <div className="">
                      <p className="text-white fw-500 mb-0">Sample article</p>
                    </div>
                  </div>
                  <div className="">
                    <a
                      href="/#"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <div
                        role="button"
                        data-bs-toggle="tooltip"
                        data-bs-title="Open in new Browser"
                        data-bs-placement="top"
                        className="d-block"
                      >
                        <img src="/assets/CopySimple.svg" alt="" />
                      </div>
                    </a>
                  </div>
                </div>

                <div className="p-3">
                  <h6 className="fs-14 fw-500 mt-2">Contact form</h6>
                  <Input
                    label="Your name"
                    id="Yourname"
                    placeholder=""
                    type="textbox"
                    disabled=""
                  />
                  <Input
                    label="Your email address"
                    id="Youremailaddress"
                    placeholder=""
                    type="email"
                    disabled=""
                  />
                  <Input label="Subject" id="Subject" placeholder="" type="textbox" disabled="" />
                  <TextArea label="Description" placeholder="" rowCount="6" />
                  <div className="text-center">
                    <button
                      className="bg-white border border-bor-dot-blue border-1 text-black mt-4 fw-500 fs-14 rounded p-2 w-100"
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
                    <div
                      className="g-recaptcha"
                      data-sitekey="6Lel4Z4UAAAAAOa8LO1Q9mqKRUiMYl_00o5mXJrR"
                    />
                  </div>

                  <button
                    className="btn btn-primary w-100 mt-4 p-2 send btn-blue-hover"
                    type="submit"
                    value=""
                  >
                    SEND
                  </button>

                  <p className="text-center mt-4 text-dark-blue-bb">
                    <span className="powered-label"> Powered by, Gsoftcomm</span>
                  </p>
                </div>
              </div>
              {/* <!-- end --> */}
            </div>
          </div>
        </div>
        <div className="ask-btn mt-4 mb-2 text-end">
          <a
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="btn bg-blue-active rounded-circle text-white px-2 py-1 need-ask"
            tabIndex="-1"
            role="button"
            data-bs-container="body"
            data-bs-toggle="popover"
            data-bs-trigger="hover focus"
            data-bs-placement="left"
            data-bs-content="Need help?"
          >
            <img src="/assets/Qicon.svg" alt="" />
          </a>
        </div>
      </div>
    </ModalMobile>
  );
}

export default WidgetModalOnMobile;
