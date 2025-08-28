import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Layout from '../../../common/layout';
import HelpCanvas from '../../../common/components/canvas/HelpCanvas';
import ChannelBox from '../../../common/components/common/ChannelBox';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ReadMoreLess from '../../../common/components/common/ReadMoreLess';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import DeleteWidgetModal from '../../../common/components/modals/DeleteModal';
import RenameWidgetModal from '../../../common/components/modals/RenameWidgetModal';
import NewWidgetCreationModal from '../../../common/components/modals/NewWidgetCreationModal';
import WidgetEmbededCodeModal from '../../../common/components/modals/WidgetEmbededCodeModal';

function NewSupportWidget() {
  const navigate = useNavigate();

  const [showCreateNewWidgetModal, setShowCreateNewWidgetModal] = useState(false);
  const [showDeleteWidgetModal, setShowDeleteWidgetModal] = useState(false);
  const [showRenameWidgetModal, setShowRenameWidgetModal] = useState(false);
  const [showWidgetEmbededCodeModal, setShowWidgetEmbededCodeModal] = useState(false);

  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });

  const callBack = (message, type) => {
    setToastAction({ isVisible: true, message, type });
    if (type === 'rename') {
      setShowRenameWidgetModal(false);
    } else if (type === 'delete') {
      setShowDeleteWidgetModal(false);
    } else if (type === 'created') {
      setShowCreateNewWidgetModal(false);
    }
  };

  const dataAvailableWidgets = [
    {
      active: true,
      companyName: 'Gsoft',
      title: 'Gsoftcomm',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Abccorporation',
      title: 'Forerun sample',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Gsoft',
      title: 'ABC corp.',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Agentxyz',
      title: 'Agent XYZ',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Abccorporation',
      title: 'Forerun sample',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Gsoft',
      title: 'ABC corp.',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Agentxyz',
      title: 'Agent XYZ',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Gsoft',
      title: 'Gsoftcomm',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Abccorporation',
      title: 'Forerun sample',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Gsoft',
      title: 'ABC corp.',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Agentxyz',
      title: 'Agent XYZ',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
    {
      active: true,
      companyName: 'Agentxyz',
      title: 'Agent XYZ',
      desc: 'Configure chat widget.',
      isDefault: false,
    },
  ];

  return (
    <>
      <Layout title="comm support" headerTitle="Settings" favIcon="/favicon-support.svg">
        <div className="wrapper">
          <div className="d-flex">
            <div className="bg-gray-bright w-100">
              <div className="d-flex flex-column flex-lg-row gap-3 p-16px p-md-19px mt-66px ms-md-0 ms-lg-65px h-fit me-0 me-lg-2">
                <div className="col-lg-9 col-sm-12 left-sec bg-white bg-white rounded ">
                  <div className="pt-28px pb-20px ps-23px pe-25px scroll-channel scroll-custom">
                    <div className="d-flex justify-content-between">
                      <div className="d-flex gap-2 left-mob">
                        <div
                          role="button"
                          className="left-widget d-none d-lg-block"
                          onClick={() => {
                            navigate('/support-widget');
                          }}
                        >
                          <a
                            onClick={(e) => {
                              e.preventDefault();
                            }}
                            href="/#"
                            className="d-flex justify-content-center"
                          >
                            <img src="/assets/leftback.svg" alt="" />
                          </a>
                        </div>
                        <div>
                          <h6 className="fw-500 fs-16px mb-2 d-flex gap-2">
                            <a href="/support-widget/" className="d-block d-lg-none">
                              <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                            </a>{' '}
                            Widget
                          </h6>
                          <p className="text-secondary fs-6 mb-1">
                            Embedded communication form and questionary addon to your website
                          </p>
                        </div>
                        <div>
                          <a
                            href="/#"
                            id="backBtn"
                            className="backBtn text-dark ms-2 d-flex d-md-flex d-lg-none fw-medium align-items-center"
                          >
                            <img src="/assets/Subtract.svg" alt="" />
                          </a>
                        </div>
                      </div>

                      <div className="d-none d-lg-block">
                        <a
                          href="/#"
                          data-bs-toggle="offcanvas"
                          data-bs-target="#offcanvasRight"
                          aria-controls="offcanvasRight"
                        >
                          <img className="pe-2" src="/assets/help-circle.svg" alt="" /> Need help
                        </a>
                      </div>
                    </div>

                    {/* <!--new widget creation start --> */}

                    {showCreateNewWidgetModal ? (
                      <NewWidgetCreationModal
                        onClose={() => {
                          setShowCreateNewWidgetModal(false);
                        }}
                        callBack={callBack}
                      />
                    ) : (
                      <>
                        {/* <!-- create widget box starts --> */}
                        <div
                          id="createWidgetBtnBox"
                          className="bg-amour d-flex flex-column flex-md-row flex-lg-row gap-4 p-4 mb-4 mt-4 rounded  align-items-sm-start align-items-lg-center justify-content-between"
                        >
                          <div className="d-flex align-items-center gap-3">
                            <div>
                              <img src="/assets/create-widget.svg" alt="" />
                            </div>

                            <div>
                              <p className="text-secondary fw-medium mb-0">
                                Start creating a new widget for your website to simplify the
                                customer interaction. Click on
                                <a href="/#"> Create new widget</a>
                              </p>
                            </div>
                          </div>

                          <div className="create-wid">
                            <button
                              type="button"
                              id="createWidgetBtn"
                              className="btn bg-black fw-medium fs-14px text-white px-4 py-12px"
                              onClick={() => {
                                setShowCreateNewWidgetModal(true);
                              }}
                            >
                              Create new widget
                            </button>
                          </div>
                        </div>
                        {/* <!-- create widget box ends --> */}
                      </>
                    )}

                    {/* <!--new widget creation ends --> */}
                    <div className="d-flex align-items-center flex-wrap justify-content-between mt-5">
                      <div className="d-flex flex-column mb-3">
                        <p className="text-dark fs-14 mb-0">Available widgets (12)</p>
                      </div>
                      <div className="ms-lg-auto ms-sm-0 search-sm">
                        <SearchWithBorder
                          placeholderText="Search Widget"
                          onChange={() => {}}
                          clearBtn={() => {}}
                        />
                      </div>
                    </div>
                    <div className="row">
                      {dataAvailableWidgets?.map((data, index) => (
                        <ChannelBox
                          key={index}
                          channelImg="/assets/support-icon.svg"
                          title={data?.title}
                          companyName={data?.companyName}
                          path="/support-widget/configure-widget"
                          channelId={index}
                          isDefault={data?.isDefault}
                          setShowDeleteWidgetModal={setShowDeleteWidgetModal}
                          setShowRenameWidgetModal={setShowRenameWidgetModal}
                          setShowWidgetEmbededCodeModal={setShowWidgetEmbededCodeModal}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 col-sm-12 bg-white rounded right-sec d-none d-lg-block">
                  <div className="d-flex justify-content-between mb-2 mx-4 pt-4 pb-3">
                    <div>
                      <p className="fs-14px fw-medium text-primary mb-0">
                        <a
                          href="/#"
                          id="rgt-btn"
                          className="rgt-btn text-dark d-lg-none d-sm-block fw-medium"
                        >
                          <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                        </a>{' '}
                        What is widget?
                      </p>
                    </div>
                  </div>
                  <div className="mx-4 rounded mb-4">
                    <ReadMoreLess
                      id="read-2"
                      text="Lorem ipsum dolor sit amet, consectetur adipisicing elit.Libero fuga facilis vel consectetur quos sapiente deleniti eveniet dolores tempore eos deserunt facilis vel consectetur quos sapiente deleniti eveniet dolores tempore eos deserunt"
                      moreText="officia quis ab? Excepturi vero tempore minus beatae voluptatem!"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>

      <DeleteWidgetModal
        isOpen={showDeleteWidgetModal}
        onClose={() => {
          setShowDeleteWidgetModal(false);
        }}
        callBack={callBack}
        text="the widget Gsoftcomm from the list."
      />

      <WidgetEmbededCodeModal
        isOpen={showWidgetEmbededCodeModal}
        onClose={() => {
          setShowWidgetEmbededCodeModal(false);
        }}
      />

      <RenameWidgetModal
        isOpen={showRenameWidgetModal}
        onClose={() => {
          setShowRenameWidgetModal(false);
        }}
        callBack={callBack}
      />

      <HelpCanvas />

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
    </>
  );
}

export default NewSupportWidget;
