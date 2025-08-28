import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Support from '../components/Support';
import Layout from '../../../common/layout';
import Apperance from '../components/Apperance';
import EmbedCode from '../components/EmbedCode';
import SupportTab from '../components/SupportTab';
import ContactForm from '../components/ContactForm';
import Configuration from '../components/Configuration';
import Input from '../../../common/components/forms/Input';
import CheckboxTickChat from '../components/checkBoxTickChat';
import Select2 from '../../../common/components/forms/Select2';
import LauncherBtnSupport from '../components/LauncherBtnSupport';
import WidgetModalOnMobile from '../components/WidgetModalOnMobile';
import HelpCanvas from '../../../common/components/canvas/HelpCanvas';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import DeleteWidgetModal from '../../../common/components/modals/DeleteModal';

function ConfigureWidget() {
  const navigate = useNavigate();

  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });

  const [showContactForm, setShowContactForm] = useState(false);

  const [activeLauncherButton, setActiveLauncherButton] = useState(1);
  const [showDeleteWidgetModal, setShowDeleteWidgetModal] = useState({ show: false, type: '' });
  const [showKnowledgeBaseSelectCategory, setShowKnowledgeBaseSelectCategory] = useState(false);

  const [selectedFormType, setSelectedFormType] = useState({
    raiseAnIssue: false,
    statusEnquiry: false,
    askAQuestion: false,
  });

  const callBack = (message, type) => {
    setToastAction({ isVisible: true, message, type });

    if (type === 'delete') {
      setShowDeleteWidgetModal({ show: false, type: '' });
      setSelectedFormType((prevState) => ({
        ...prevState,
        [showDeleteWidgetModal?.type]: false,
      }));
    }
  };

  return (
    <>
      <Layout title="comm support" headerTitle="Settings" favIcon="/favicon-support.svg">
        <div className="wrapper">
          <div className="d-flex">
            <div className="bg-gray-bright w-100">
              <div className="d-flex flex-lg-row flex-sm-column flex-column gap-3 p-16px p-md-19px mt-66px ms-md-0 ms-lg-65px flex-xl-column h-fit">
                <div className="d-flex flex-lg-row flex-sm-column flex-column bg-white shadow-1 rounded widget-sec h-100">
                  <div className="col-lg-9 col-sm-12 left-sec pe-lg-3 col-12 pe-0">
                    <div className="bg-white rounded pt-28px ps-23px pe-25px widget-p-mob">
                      <div className="d-flex justify-content-between">
                        <div className="d-flex gap-2 left-mob">
                          <div
                            role="button"
                            className="left-widget d-none d-lg-block"
                            onClick={() => {
                              navigate('/support-widget/new-widgets');
                            }}
                          >
                            <a
                              href="/support-widget/new-widgets"
                              className="d-flex justify-content-center"
                            >
                              <img src="/assets/leftback.svg" alt="" />
                            </a>
                          </div>
                          <div>
                            <h6 className="fw-500 fs-16px mb-2 d-flex gap-2">
                              <a href="/support-widget/new-widgets/" className="d-block d-lg-none">
                                <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                              </a>{' '}
                              Widget
                            </h6>
                            <p className="text-secondary fs-6 mb-1">
                              Configure your widget and Embeded to your website
                            </p>
                          </div>
                        </div>
                        <div className="d-none d-lg-block">
                          <a
                            href="/#"
                            data-bs-toggle="offcanvas"
                            data-bs-target="#offcanvasRight"
                            aria-controls="offcanvasRight"
                            onClick={(e) => {
                              e.preventDefault();
                            }}
                          >
                            <img src="/assets/help-circle.svg" alt="" />
                            Need help
                          </a>
                        </div>
                        <div className="d-block d-lg-none">
                          <a
                            data-bs-toggle="modal"
                            data-bs-target="#widgetmodalmob"
                            className="text-dark ms-2 d-flex d-md-flex d-lg-none d-sm-block fw-medium align-items-center gap-1"
                            href="/#"
                            onClick={(e) => {
                              e.preventDefault();
                            }}
                          >
                            <img src="/assets/widget.svg" alt="" />
                          </a>
                        </div>
                      </div>

                      <div className="con mt-4">
                        {/* <!-- stepper start --> */}
                        <SupportTab />
                        {/* <!-- Stepper end --> */}

                        <div className="tab-content" id="pills-tabContent">
                          <div
                            className="tab-pane fade show active ps-1 position-relative"
                            id="tab-getStarted"
                            role="tabpanel"
                            aria-labelledby="pills-home-tab"
                          >
                            <div className="scroll-wrap scroll-custom p-1 pe-3 position-relative">
                              <div className="row gx-5">
                                <div className="col-lg-8 col-sm-12 tab-left">
                                  <div className="d-flex flex-column flex-lg-row gap-lg-5">
                                    <div className="col-sm-8 mt-3">
                                      <Input
                                        label="Banner message"
                                        id="bannerMsg"
                                        placeholder="Hi, good to see you!"
                                        type="textbox"
                                        disabled={false}
                                        value="Your Support Assistant"
                                        onChange={() => {}}
                                      />
                                    </div>
                                    <div className="col-sm-8 mt-3">
                                      <Input
                                        label="Banner description"
                                        id="bannerDesc"
                                        placeholder="How can we help?"
                                        type="textbox"
                                        disabled={false}
                                        value="How can we help?"
                                        onChange={() => {}}
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className="col-lg-8 col-sm-12 tab-left">
                                  <div className="d-flex flex-column flex-lg-row gap-lg-5">
                                    <div className="col-sm-8 mt-3">
                                      <p className="mt-3">Launcher button</p>
                                      <div className="d-flex gap-3">
                                        <LauncherBtnSupport
                                          img="/assets/Qicon.svg"
                                          active={activeLauncherButton === 1}
                                          setActiveLauncherButton={setActiveLauncherButton}
                                          id={1}
                                        />
                                        <LauncherBtnSupport
                                          img="/assets/chat-bot-icon.svg"
                                          active={activeLauncherButton === 2}
                                          setActiveLauncherButton={setActiveLauncherButton}
                                          id={2}
                                        />
                                        <LauncherBtnSupport
                                          img="/assets/fluent_bot_regular.svg"
                                          active={activeLauncherButton === 3}
                                          setActiveLauncherButton={setActiveLauncherButton}
                                          id={3}
                                        />
                                        <LauncherBtnSupport
                                          img="/assets/chat-icon.svg"
                                          active={activeLauncherButton === 4}
                                          setActiveLauncherButton={setActiveLauncherButton}
                                          id={4}
                                        />
                                        <LauncherBtnSupport
                                          img="/assets/support-music.svg"
                                          active={activeLauncherButton === 5}
                                          setActiveLauncherButton={setActiveLauncherButton}
                                          id={5}
                                        />
                                      </div>
                                    </div>
                                    <div className="col-sm-8 mt-3">
                                      <Input
                                        label="Launcher button tooltip"
                                        id="Launchertext"
                                        placeholder="How can we help?"
                                        type="textbox"
                                        disabled={false}
                                        value="Need help?"
                                        onChange={() => {}}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="shadow-10 mt-5 p-4 rounded" id="sample-form">
                                <div className="row gx-5">
                                  <div className="col-lg-12 col-sm-12 d-flex justify-content-between">
                                    <div className="">
                                      <h6 className="fs-14 fw-500 mb-0">Contact form</h6>
                                    </div>
                                    <div className="">
                                      <CheckboxTickChat
                                        checkid="check"
                                        title=""
                                        onChange={setShowContactForm}
                                      />
                                    </div>
                                  </div>
                                  <ContactForm
                                    show={showContactForm}
                                    setShowDeleteWidgetModal={setShowDeleteWidgetModal}
                                    setSelectedFormType={setSelectedFormType}
                                    selectedFormType={selectedFormType}
                                  />
                                </div>
                              </div>
                              <div className="shadow-6 mt-4 p-4 rounded">
                                <div className="row gx-5">
                                  <div className="col-lg-12 col-sm-12 d-flex justify-content-between">
                                    <div className="">
                                      <h6 className="fs-14 fw-500 mb-0">Knowledge Base</h6>
                                    </div>
                                    <div className="">
                                      <CheckboxTickChat
                                        checkid="knowledgebase"
                                        title=""
                                        onChange={setShowKnowledgeBaseSelectCategory}
                                      />
                                    </div>
                                  </div>
                                  <div className="col-lg-6 col-sm-12 knowledgecategory">
                                    <div className="form-group mt-3">
                                      <label className="mb-1">Select category</label>
                                      <Select2 show={showKnowledgeBaseSelectCategory} />
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div
                                className={`mt-4 rounded select-approach ${
                                  showContactForm && showKnowledgeBaseSelectCategory ? '' : 'd-none'
                                } `}
                                id="sample-form-normal"
                              >
                                <div className="row gx-5">
                                  <div className="">
                                    <h6 className="fs-14 mt-2 fw-500">Select approach</h6>
                                  </div>
                                  <div className="col-lg-5 col-sm-6">
                                    <div className="custom-input-item form-check shadow-10 cursor-pointer border rounded d-flex gap-3 px-4 py-4 mt-3 input-box-height">
                                      <input
                                        className="form-check-input gs-radio ms-0"
                                        type="radio"
                                        name="Normal"
                                        id="Normal"
                                        checked
                                        onChange={() => {}}
                                      />
                                      <label
                                        className="form-check-label d-flex flex-column"
                                        htmlFor="Normal"
                                      >
                                        <h6 className="fw-bold fs-14 text-primary">Normal</h6>
                                        <p className="text-primary mb-0">
                                          In this mode the contact feature shows initaily on chat
                                          window along with knowledge base.
                                        </p>
                                      </label>
                                    </div>
                                  </div>

                                  <div className="col-lg-5 col-sm-6">
                                    <div className="custom-input-item form-check shadow-10 cursor-pointer border rounded d-flex gap-3 px-4 py-4 mt-3 input-box-height">
                                      <input
                                        className="form-check-input gs-radio ms-0"
                                        type="radio"
                                        name="Normal"
                                        id="Normal2"
                                        onChange={() => {}}
                                      />
                                      <label
                                        className="form-check-label d-flex flex-column"
                                        htmlFor="Normal2"
                                      >
                                        <h6 className="fw-bold fs-14 text-primary">Optmized</h6>
                                        <p className="text-primary mb-0">
                                          In this mode the contact feature shows only after read the
                                          specific article.
                                        </p>
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="setting-buttons d-flex align-items-end mt-5 mb-5">
                                <button
                                  type="button"
                                  className="firstNext next btn bg-black fw-medium fs-14px text-white px-4 py-12px"
                                  id="liveToastBtn"
                                >
                                  Save
                                </button>
                                <a
                                  href="/chat-widget/new-widget/"
                                  className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-4 py-12px ms-3"
                                >
                                  Cancel
                                </a>
                              </div>
                            </div>
                          </div>

                          <Configuration />
                          <Apperance />
                          <EmbedCode />
                        </div>
                      </div>
                    </div>
                  </div>

                  <Support />

                  {/* <!-- right box ends --> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>

      <DeleteWidgetModal
        isOpen={showDeleteWidgetModal?.show}
        onClose={() => {
          setShowDeleteWidgetModal({ show: false, type: '' });
        }}
        callBack={callBack}
        text=" ticket fields."
      />

      {toastAction?.isVisible ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false });
          }}
        >
          <span>
            You have successfully
            <span className="fw-bolder">{toastAction?.message}</span> the Widget
          </span>
        </ToastSuccess>
      ) : null}

      <HelpCanvas />

      {/* <!-- widget modal on mobile --> */}

      <WidgetModalOnMobile />
    </>
  );
}

export default ConfigureWidget;
