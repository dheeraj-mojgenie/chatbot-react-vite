import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../../../common/layout';
import useStore from '../../store/store';
import CreditPacksTab from '../../components/virtual-number/CreditPacksTab';
import CreditCardTab from '../../components/virtual-number/CreditCardTab';
import PayPalTab from '../../components/virtual-number/PayPalTab';
import UpiPaymentTab from '../../components/virtual-number/UpiPaymentTab';
import NetBankingTab from '../../components/virtual-number/NetBankingTab';
import CryptocurrencyTab from '../../components/virtual-number/CryptocurrencyTab';
import ToastError from '../../../../common/components/toast/ToastError';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import { PaymentRazorpay } from '../../../../common/api-collection/Telephony/VirtualNumber';

function Payment() {
  const { toastAction, setToastAction, orderDetails } = useStore();
  const [paymentInfo, setPaymentInfo] = useState({
    amount: orderDetails?.amount,
    currency: '₹',
    termsAccepted: false,
    activeTab: 'credit-packs',
    cardDetails: {
      number: '',
      name: '',
      expiry: '',
      cvv: '',
    },
    upiId: '',
    selectedBank: '',
    paypalEmail: '',
    paypalPassword: '',
  });

  const PAYMENT_METHODS = [
    {
      id: 'credit-packs',
      title: 'Credit Packs',
      icon: '/assets/dollar-icon.svg',
      balance: orderDetails?.amount,
      description: `Balance: ₹ ${orderDetails?.amount}`,
    },
    {
      id: 'credit-card',
      title: 'Credit/debit card',
      icon: '/assets/MasterCard.svg',
      description: '',
    },
    {
      id: 'paypal',
      title: 'PayPal',
      icon: '/assets/paypal.svg',
      balance: orderDetails?.amount,
      description: `Balance: ₹ ${orderDetails?.amount}`,
    },
    {
      id: 'upi',
      title: 'UPI Payment',
      icon: '/assets/upiicon.svg',
      description: 'Available in India only',
    },
    {
      id: 'netbanking',
      title: 'Net Banking',
      icon: '/assets/netbanking.svg',
      description: '',
    },
    {
      id: 'crypto',
      title: 'Cryptocurrency',
      icon: '/assets/crypto.svg',
      description: 'Available: USDT',
    },
  ];

  const handlePaymentMethodChange = (method) => {
    setPaymentInfo((prev) => ({
      ...prev,
      activeTab: method,
    }));
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle card input changes
  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentInfo((prev) => ({
      ...prev,
      cardDetails: {
        ...prev.cardDetails,
        [name]: value,
      },
    }));
  };

  // Handle terms checkbox
  const handleTermsChange = (e) => {
    setPaymentInfo((prev) => ({
      ...prev,
      termsAccepted: e.target.checked,
    }));
  };

  // Handle payment submission
  const handlePaymentSubmit = (e) => {
    e.preventDefault();

    const SuccessData = {
      type: 'customer_payments',
      attributes: {
        transaction_id: 'pay_QUJkkEInmo7MvB',
        customer_order_id: 1,
        payment_response: {
          razorpay_order_id: 'order_QUJjwiuET5RU8D',
          razorpay_payment_id: 'pay_QUJkkEInmo7MvB',
          razorpay_signature: '06733076a8bf04bd5cc61c4423d7ae820540ed412571e7bc6cbacc2f49f97914',
        },
        billing_address: 'shdmnnmsbdsd iosasjsdakc jj',
        billing_phone: '919555669957',
        status: 'success',
        remarks: 'ehwbkcddsb',
      },
    };

    const FailedData = {
      type: 'customer_payments',
      attributes: {
        transaction_id: 'pay_QUPdPP69DFRRKs',
        customer_order_id: 3,
        payment_response: {
          code: 'BAD_REQUEST_ERROR',
          description:
            "Your payment didn't go through as it was declined by the bank. Try another payment method or contact your bank.",
          metadata: {
            order_id: 'order_QSpUUIr3ZZ6NFZ',
            payment_id: 'pay_QUPdPP69DFRRKs',
            reason: 'payment_failed',
            source: 'bank',
            step: 'payment_authorization',
          },
        },
        billing_address: 'irelh kjefl jj',
        billing_phone: '919555669957',
        status: 'failed',
        remarks:
          "Your payment didn't go through as it was declined by the bank. Try another payment method or contact your bank",
      },
    };

    const WalletData = {
      type: 'customer_payments',
      attributes: {
        customer_order_id: 14,
        remarks: 'qwertyuiopasdfghjkl',
      },
    };

    PaymentRazorpay()
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully payment submission',
          type: 'success',
        });
      })
      ?.catch(() => {})
      ?.finally(() => {});
  };

  return (
    <Layout
      title="comm voice"
      headerTitle="Virtual Number"
      favIcon="/favicon-voice.ico"
      active="/app/comm-telephony/virtual-number"
      sideNavIcon="/assets/sidenav/comm-voice-logo.svg"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
              <div className="d-flex gap-2 left-mob">
                <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                  <Link
                    to="/comm-telephony/purchase-summary/"
                    className="d-flex justify-content-center"
                  >
                    <img src="/assets/leftback.svg" alt="" />
                  </Link>
                </div>
                <div className="roles-top">
                  <h5 className="fs-16px fw-500 d-flex gap-2">
                    <Link to="/comm-telephony/purchase-summary/" className="d-block d-lg-none">
                      <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                    </Link>{' '}
                    Payment
                  </h5>
                  <p className="mb-0 text-secondary d-none d-lg-block d-sm-block">
                    Complete your payment to purchase the selected virtual numbers
                  </p>
                </div>
              </div>
              <div className="scroll-custom pb-3 scroll-payment mt-0 pt-3 mt-lg-4 mt-sm-4">
                <div className="d-flex row">
                  <div className="col-lg-3 col-sm-12 payment-tab-heading">
                    <div
                      className="nav flex-column nav-pills me-3 payment-wrap shadow-10 rounded"
                      id="v-pills-tab"
                      role="tablist"
                      aria-orientation="vertical"
                    >
                      {PAYMENT_METHODS.map((method) => (
                        <button
                          key={method.id}
                          className={`nav-link nav-link-payment bg-light-gray-color-bg ${
                            paymentInfo.activeTab === method.id ? 'active' : ''
                          }`}
                          id={`${method.id}-tab`}
                          data-bs-toggle="pill"
                          data-bs-target={`#${method.id}`}
                          type="button"
                          role="tab"
                          aria-controls={method.id}
                          aria-selected={paymentInfo.activeTab === method.id}
                          onClick={() => handlePaymentMethodChange(method.id)}
                        >
                          <div className="row align-items-center">
                            <div className="col-lg-2 col-12 d-flex align-items-center justify-content-center">
                              <img src={method.icon} alt="" />
                            </div>
                            <div className="col-lg-7 d-none d-lg-block d-sm-none payment-option">
                              <h6>{method.title || '_'}</h6>
                              {method.description && <p>{method.description || '_'}</p>}
                            </div>
                            <div className="col-lg-3 col-6 d-flex justify-content-end">
                              <div
                                className={`payment-active-btn ${
                                  paymentInfo.activeTab === method.id ? '' : 'd-none'
                                }`}
                              >
                                <img src="/assets/export-black-round.svg" alt="" />
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="col-lg-9 col-sm-12 px-lg-3 px-3 px-sm-1">
                    <div className="shadow-10 rounded py-3 pt-4 tab-content-payment">
                      <div className="tab-content credit-pack" id="v-pills-tabContent">
                        {/* Credit Packs Tab */}
                        <CreditPacksTab
                          paymentInfo={paymentInfo}
                          handleTermsChange={handleTermsChange}
                          handlePaymentSubmit={handlePaymentSubmit}
                        />
                        {/* Credit Card Tab */}
                        <CreditCardTab
                          paymentInfo={paymentInfo}
                          handleCardInputChange={handleCardInputChange}
                          handleTermsChange={handleTermsChange}
                          handlePaymentSubmit={handlePaymentSubmit}
                        />
                        {/* PayPal Tab */}
                        <PayPalTab
                          paymentInfo={paymentInfo}
                          handleInputChange={handleInputChange}
                          handlePaymentSubmit={handlePaymentSubmit}
                        />

                        {/* UPI Payment Tab */}
                        <UpiPaymentTab
                          paymentInfo={paymentInfo}
                          handleInputChange={handleInputChange}
                          handleTermsChange={handleTermsChange}
                          handlePaymentSubmit={handlePaymentSubmit}
                        />

                        {/* Net Banking Tab */}
                        <NetBankingTab
                          paymentInfo={paymentInfo}
                          handleInputChange={handleInputChange}
                          handleTermsChange={handleTermsChange}
                          handlePaymentSubmit={handlePaymentSubmit}
                        />
                        {/* Cryptocurrency Tab */}
                        <CryptocurrencyTab
                          paymentInfo={paymentInfo}
                          handleTermsChange={handleTermsChange}
                          handlePaymentSubmit={handlePaymentSubmit}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {toastAction.type === 'success' ? (
                <ToastSuccess
                  id="smsSendButtonMsg"
                  onClose={() => {
                    setToastAction({ isVisible: false });
                  }}
                  showToast={toastAction?.isVisible}
                >
                  <span>{toastAction?.message}</span>
                </ToastSuccess>
              ) : (
                <ToastError
                  id="RenameWidgetMsg"
                  onClose={() => {
                    setToastAction({ isVisible: false, message: '' });
                  }}
                  showToast={toastAction?.isVisible}
                  isSuccess={false}
                >
                  <span>{toastAction?.message}</span>
                </ToastError>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Payment;
