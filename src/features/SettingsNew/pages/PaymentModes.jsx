import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../../common/layout';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
// import Selectbox from '../../Campaigns/Components/All/Selectbox';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';
import InputModal from '../../CommVoice/components/InputModal';
import ButtonToast from '../../../common/components/toast/ButtonToast';
import ButtonWhiteModalCancel from '../../../common/components/buttons/ButtonWhiteModalCancel';
import ToastCustom from '../../CommVoiceAdmin/components/call-back-list/ToastCustom';
import PaymentMode from '../components/PaymentMode';
import DisablePaymentModal from '../components/DisablePaymentModal';
import PaginationWithCount from '../../../common/components/pagination/PaginationWithCount';
import PublishPaymentModeModal from '../components/PublishPaymentModeModal';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import EnablePaymentModal from '../components/EnablePaymentModal';
import PaymentModeOffCanvas from '../components/PaymentModeOffCanvas';
import Selectbox from '../../CommVoice/components/Selectbox';

function PaymentModes() {
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [show, setShow] = useState({ isVisible: false, type: '' });

  const [refresh, setRefresh] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState();

  const paymentModesArray = [
    {
      name: 'Wallet',
      path: '/assets/wallet-2.svg',
      isEnabled: true,
    },
    {
      name: 'Credit / debit Card',
      path: '/assets/MasterCard.svg',
      isEnabled: true,
    },
    {
      name: 'PayPal',
      path: '/assets/paypal.svg',
      isEnabled: false,
    },
    {
      name: 'UPI Payment',
      path: '/assets/upi.svg',
      isEnabled: true,
    },
    {
      name: 'Net Banking',
      path: '/assets/bank.svg',
      isEnabled: true,
    },
    {
      name: 'Cryptocurrency',
      path: '/assets/crypto.svg',
      isEnabled: false,
    },
  ];
  const handlePublishPaymentMode = () => {
    setIsLoading(true);
    if (show?.type === 'publish-payment-mode') {
      setToastAction({
        isVisible: true,
        message: 'Payment mode published successfully.',
        type: 'success',
      });
      setShow({ isVisible: false, type: '' });
    }
  };
  const handleEnablePaymentMode = () => {
    if (show.type === 'enable-payemnt-mode') {
      setToastAction({
        isVisible: true,
        message: 'Payment mode enabled successfully.',
        type: 'success',
      });
      setShow({ isVisible: false, type: '' });
    }
  };
  const handleDisablePaymentMode = () => {
    if (show.type === 'disable-payemnt-mode') {
      setToastAction({
        isVisible: true,
        message: 'Payment mode disabled successfully.',
        type: 'success',
      });
      setShow({ isVisible: false, type: '' });
    }
  };
  return (
    <Layout title="comm voice" headerTitle="Settings" favIcon="/assets/favIcons/favicon-voice.ico">
      <div className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
        <div className="col-lg-12 ps-lg-0">
          <div className="row h-100">
            <div className="col-12">
              <div className="row gx-0 bg-white rounded p-3 p-md-4">
                <div className="col-12 col-md-6 col-lg-8">
                  <div className="d-flex gap-2">
                    <div role="button" className="left-widget">
                      <Link to="/settings" className="d-flex justify-content-center">
                        <img src="/assets/leftback.svg" alt="" />
                      </Link>
                    </div>

                    <div role="button" className="d-none">
                      <Link to="/settings" className="d-flex justify-content-center">
                        <img src="/assets/mobile-back.svg" alt="" />
                      </Link>
                    </div>
                    <div className="d-flex flex-column">
                      <p className="fs-14px fw-bolder text-primary mb-0">Payment Modes</p>
                      <p className="fs-13px text-secondary mb-0">
                        Lorem ipsum dolor sit amet, consectetur
                      </p>
                    </div>
                  </div>
                </div>

                <div className="equal-pad-plan payment-mob-pad">
                  <div className="col-lg-12 col-sm-12 left-sec rounded p-0">
                    <div className="scroll-custom scroll-plan pe-0 pe-md-2 ps-0 ps-md-2 sms-padding">
                      <div className="row mt-4">
                        <div className="col-12 col-md-6 col-lg-3">
                          <SearchWithBorder placeholderText="Search plan" />
                        </div>
                        <div className="col-12 col-md-6 col-lg-9 mt-3 mt-md-0">
                          <div className="d-flex align-items-center justify-content-start justify-content-md-end align-items-center gap-3">
                            <div className="select-region">
                              <Selectbox label="" options={['Region ', 'Region', 'Region']} />
                            </div>

                            <a
                              href="/#"
                              className="save-url plan-btn-mob btn bg-black fw-medium d-flex align-items-center justify-content-center text-white px-3 py-12px publish-mode"
                              id="publish-payment-mode-btn-toast"
                              onClick={(e) => {
                                e.preventDefault();
                                setShow({ isVisible: true, type: 'publish-payment-mode' });
                              }}
                            >
                              Publish Modes
                            </a>
                          </div>
                        </div>

                        <div id="smsListTable" className="mt-3">
                          <div className="vendor-plans-table">
                            {paymentModesArray.map((item, index) => (
                              <PaymentMode
                                key={index}
                                name={item.name}
                                path={item.path}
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
          <ToastCustom id="saveUrlBtnMsg" btnId="saveUrlBtn">
            You have successfully added the link.
          </ToastCustom>
          <ToastCustom id="addBtnNameMsg" btnId="addBtnName">
            You have successfully added the button.
          </ToastCustom>
          <ToastCustom id="addRequestBtnMsg" btnId="addRequestBtn">
            WhatsApp template created successfully
          </ToastCustom>
        </div>
      </div>

      <Modal width="500px" id="publishplan">
        <div className="d-flex justify-content-between">
          <div className="d-flex flex-column">
            <p className="fs-16px text-primary fw-medium mb-0">Publish</p>
            <p className="text-primary mb-24px">This action will publish the Subscription Plans</p>
          </div>

          <ModalClose />
        </div>

        <div className="d-flex gap-3 p-3 rounded bg-off-green mb-4">
          <div>
            <img src="/assets/info-blue.svg" alt="info" />
          </div>
          <div>
            <p className="mb-0 text-mariner">
              Once you publish the plans will be updated at the customer panel
            </p>
          </div>
        </div>
        <InputModal
          label="To confirm this action please type “Publish”"
          id="AgentXYZ"
          placeholder="Type “Publish”"
          type="textbox"
          disabled=""
        />

        <div className="modal-footer border-top-0 justify-content-start p-0 mt-4">
          <ButtonToast text="Publish" btnID="Publishafieldbtn" />
          <ButtonWhiteModalCancel text="Cancel" />
        </div>
      </Modal>

      {/* <ToastCustom id="PublishaddGroupBtnMsg" btnId="disable-toast-btn">
        Payment mode disabled successfully.
      </ToastCustom>
      <ToastCustom id="publish-payment-mode-toast" btnId="publish-payment-mode-btn-toast">
        Payment mode published successfully.
      </ToastCustom> */}

      <PublishPaymentModeModal
        show={show.isVisible && show.type === 'publish-payment-mode'}
        setShow={setShow}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey="publish"
        handleAction={handlePublishPaymentMode}
        isProcessing={isLoading}
      />
      <EnablePaymentModal
        show={show.isVisible && show.type === 'enable-payemnt-mode'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={show?.payementMode}
        handleAction={handleEnablePaymentMode}
        isProcessing={isLoading}
      />
      <DisablePaymentModal
        show={show.isVisible && show.type === 'disable-payemnt-mode'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={show?.payementMode}
        handleAction={handleDisablePaymentMode}
        isProcessing={isLoading}
      />
      <PaymentModeOffCanvas
        show={show?.isVisible && show?.type === 'payment-mode-offcanvas'}
        setShow={setShow}
        dayName={show?.day}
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

export default PaymentModes;
