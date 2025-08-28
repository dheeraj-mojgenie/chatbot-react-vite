import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../../../common/layout';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import Selectbox from '../../CommVoice/components/Selectbox';
import PaginationWithCount from '../../../common/components/pagination/PaginationWithCount';
import DisablePlanModal from '../components/DisablePlanModal';
import PublishPlanModal from '../components/PublishPlanModal';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import SubscriptionsPlan from '../components/SubscriptionsPlan';
import EnablePlanModal from '../components/EnablePlanModal';
import SubscriptionPlansOffCanvas from '../components/SubscriptionPlansOffCanvas';

function SubscriptionPlans() {
  const navigate = useNavigate();
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [show, setShow] = useState({ isVisible: false, type: '' });

  const [isLoading, setIsLoading] = useState(false);

  const subscriptionPlansArray = [
    {
      id: 1,
      name: 'Essential',
      amount: '₹ 2000',
      min: '2500',
      isEnabled: true,
    },
    { id: 2, name: 'Growth', amount: '₹ 2000', min: '2500', isEnabled: true },
    {
      id: 3,
      name: 'Business',
      amount: '₹ 2000',
      min: '2500',
      isEnabled: false,
    },
    {
      id: 4,
      name: 'Professional',
      amount: '₹ 2000',
      min: '2500',
      isEnabled: true,
    },
    {
      id: 5,
      name: 'Enterprise',
      amount: '₹ 2000',
      min: '2500',
      isEnabled: false,
    },
  ];
  const handlePublishPlan = () => {
    setToastAction({
      isVisible: true,
      message: ' Plan published successfully.',
      type: 'success',
    });
    setShow({ isVisible: false, type: '' });
  };
  const handleEnableSubscriptionPlan = () => {
    if (show.type === 'enable-subscription-plan') {
      setToastAction({
        isVisible: true,
        message: 'Plan enabled successfully.',
        type: 'success',
      });
      setShow({ isVisible: false, type: '' });
    }
  };
  const handleDisableSubscriptionPlan = () => {
    if (show.type === 'disable-subscription-plan') {
      setToastAction({
        isVisible: true,
        message: 'Plan disabled successfully.',
        type: 'success',
      });
      setShow({ isVisible: false, type: '' });
    }
  };
  return (
    <Layout
      title="comm voice"
      headerTitle="Settings"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/comm-voice-logo.svg"
    >
      <div
        className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px-none p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
        style={{ padding: '1rem' }}
      >
        <div className="col-lg-12 ps-lg-0">
          <div className="row h-100">
            <div className="col-12">
              <div className="row gx-0 bg-white rounded p-3 p-md-4">
                <div className="col-12 col-md-6 col-lg-8">
                  <div className="d-flex gap-2">
                    <div
                      role="button"
                      className="left-widget d-none d-lg-block"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(-1);
                      }}
                    >
                      <Link
                        to="/settings"
                        className="d-flex justify-content-center"
                        onClick={(e) => e.preventDefault()}
                      >
                        <img src="/assets/leftback.svg" alt="" />
                      </Link>
                    </div>

                    <div
                      role="button"
                      className="d-block d-lg-none"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(-1);
                      }}
                    >
                      <Link
                        to="/settings"
                        className="d-flex justify-content-center"
                        onClick={(e) => e.preventDefault()}
                      >
                        <img src="/assets/mobile-back.svg" alt="" />
                      </Link>
                    </div>
                    <div className="d-flex flex-column">
                      <p className="fs-16px fw-bolder text-primary mb-0">Subscription Plans</p>
                      <p className="fs-13px text-secondary mb-0">
                        Lorem ipsum dolor sit amet, consectetur
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-lg-4 col-12 mt-3 mt-md-0">
                  <div className="d-flex align-items-center justify-content-start justify-content-md-end align-items-center gap-2">
                    <button
                      type="button"
                      className="blue-btn border-blue-active btn bg-white rounded fs-14px selectNumber px-3 py-12px plan-btn-mob"
                      onClick={(e) => {
                        e.preventDefault();
                        setShow({ isVisible: true, type: 'publish-plan-modal' });
                      }}
                    >
                      Publish Plan
                    </button>

                    <Link
                      to="edit-new-plan/1"
                      className="save-url plan-btn-mob btn bg-black fw-medium d-flex align-items-center justify-content-center text-white   px-3 py-12px"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      Create Plan
                    </Link>
                  </div>
                </div>

                <div className="equal-pad-plan">
                  <div className="col-lg-12 col-sm-12 left-sec rounded p-0">
                    <div className="scroll-custom scroll-plan pe-0 pe-md-2 ps-0 ps-md-2 sms-padding">
                      <div className="row mt-4">
                        <div className="col-12 col-md-6 col-lg-3">
                          <SearchWithBorder placeholderText="Search plan" />
                        </div>
                        <div className="col-12 col-md-6 col-lg-9 mt-3 mt-md-0">
                          <div className="row d-flex align-items-center justify-content-start justify-content-md-end align-items-center">
                            <div className="col-6 col-lg-3">
                              <Selectbox label="" options={['Region ', 'Region', 'Region']} />
                            </div>

                            <div className="col-6 col-lg-3">
                              <Selectbox label="" options={['Monthly Plan', 'Yearly Plan']} />
                            </div>
                          </div>
                        </div>

                        <div id="smsListTable" className="mt-3">
                          <div className="vendor-plans-table">
                            {subscriptionPlansArray?.map((item, index) => (
                              <SubscriptionsPlan
                                key={index}
                                id={item?.id}
                                name={item.name}
                                amount={item.amount}
                                min={item.min}
                                isEnabled={item.isEnabled}
                                setShow={setShow}
                              />
                            ))}
                          </div>
                          <PaginationWithCount />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SubscriptionPlansOffCanvas
        show={show?.isVisible && show?.type === 'subcription-plan-offcanvas'}
        setShow={setShow}
        isProcessing={isLoading}
      />
      <PublishPlanModal
        show={show.isVisible && show.type === 'publish-plan-modal'}
        setShow={setShow}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey="publish"
        handleAction={handlePublishPlan}
        isProcessing={isLoading}
      />
      <EnablePlanModal
        show={show.isVisible && show.type === 'enable-subscription-plan'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={show?.planName}
        handleAction={handleEnableSubscriptionPlan}
        isProcessing={isLoading}
      />
      <DisablePlanModal
        show={show.isVisible && show.type === 'disable-subscription-plan'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={show?.planName}
        handleAction={handleDisableSubscriptionPlan}
        isProcessing={isLoading}
      />

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="publishToastMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="publishToastMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </Layout>
  );
}

export default SubscriptionPlans;
