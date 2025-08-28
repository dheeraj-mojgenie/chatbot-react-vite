/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../../../../common/layout';
import PuchaseNumberList from '../../components/virtual-number/PuchaseNumberList';
import useStore from '../../store/store';
import { CreateNumberOrder } from '../../../../common/api-collection/Telephony/VirtualNumber';

function PurchaseSummary() {
  const { selectedVirtualNumberIds, virtualNumbers, setOrderDetails } = useStore();
  const navigate = useNavigate();
  const [selectedVirtualNumbers, setSelectedVirtualNumbers] = useState([]);
  const [couponCode, setCouponCode] = useState('');
  const [couponResponseData, setCouponResponseData] = useState({
    subtotal: '',
    couponDiscount: '',
    gst: '',
    netCostPerMonth: '',
    gstPercentage: '12',
    total: '',
  });
  const [couponMessage, setCouponMessage] = useState('');
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [totalPerMonthCost, setTotalPerMonthCost] = useState(0);

  const handleRemoveCoupon = () => {
    setCouponCode('');
    setIsCouponApplied(false);
    setCouponMessage('');
  };

  const mockCouponApi = (code) =>
    new Promise((resolve) => {
      setTimeout(() => {
        const validCoupons = {
          50: { discount: 50, message: '₹50 discount applied' },
          100: { discount: 100, message: '₹100 discount applied' },
          150: { discount: 20, message: '₹20 discount applied' },
        };

        const upperCode = code.toUpperCase();
        if (validCoupons[upperCode]) {
          resolve({
            success: true,
            ...validCoupons[upperCode],
          });
        } else {
          resolve({
            success: false,
            message: 'Invalid or expired coupon code',
          });
        }
      }, 800);
    });

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponMessage('Please enter a coupon code');
      return;
    }
    setIsLoading(true);
    setCouponMessage('');
    try {
      const response = await mockCouponApi(couponCode);
      if (response.success) {
        setIsCouponApplied(true);
        setCouponMessage(response.message);
        setCouponResponseData({
          subtotal: response?.subtotal,
          couponDiscount: response?.discount,
          gst: response?.gst,
          netCostPerMonth: response?.netCostPerMonth,
          gstPercentage: response?.gstPercentage,
          total: response?.total,
        });
      } else {
        setIsCouponApplied(false);
        setCouponMessage(response.message);
      }
    } catch (error) {
      setIsCouponApplied(false);
      setCouponMessage('Failed to apply coupon. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadVirtualNumbers = async () => {
    if (!selectedVirtualNumberIds) return;
    const filteredNumbers =
      virtualNumbers?.data?.filter((number) =>
        selectedVirtualNumberIds?.includes(parseInt(number.id, 10))
      ) || [];

    const totalCost = filteredNumbers?.reduce(
      (sum, num) => sum + parseFloat(num.attributes.monthly_recurring_cost || 0),
      0
    );
    setTotalPerMonthCost(totalCost);
    setSelectedVirtualNumbers(filteredNumbers);
  };

  useEffect(() => {
    loadVirtualNumbers();
  }, [selectedVirtualNumberIds, virtualNumbers]);

  const handleCreateOrder = (orderType) => {
    if (!termsAccepted) return;
    const orderConfigs = {
      number: { number_plan_record_ids: selectedVirtualNumberIds, type: 'number', coupon_id: 2 },
      plan: { plan_id: 1, type: 'plan', coupon_id: 1, tenure: 'quarterly' },
      pack: { pack_id: 1, type: 'pack', coupon_id: 1 },
    };
    const config = orderConfigs[orderType];
    if (!config) return;
    CreateNumberOrder({
      type: 'customer_orders',
      attributes: { ...config, payment_type: 'wallet' },
    })?.then((response) => {
      setOrderDetails(response);
      navigate('/comm-telephony/payment/');
    });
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
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding purchase-summury">
              <div className="d-flex gap-2 left-mob">
                <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                  <Link
                    to="/comm-telephony/buy-virtual-number/"
                    className="d-flex justify-content-center"
                  >
                    <img src="/assets/leftback.svg" alt="" />
                  </Link>
                </div>
                <div className="roles-top">
                  <h5 className="fs-16px fw-500 d-flex gap-2">
                    <Link to="/comm-telephony/buy-virtual-number/" className="d-block d-lg-none">
                      <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                    </Link>{' '}
                    Purchase Summary
                  </h5>
                  <p className="mb-0 text-secondary">
                    Review your selected virtual numbers and complete your purchase
                  </p>
                </div>
              </div>
              <div className="row mt-2 mt-lg-4 mt-sm-4">
                <div className="col-lg-7 col-sm-12 scroll-custom pb-3 scroll-purchase px-3 ">
                  <div className="d-flex gap-3 bg-dark-bg-gray mb-3 justify-content-end align-items-center p-4 rounded mt-3 justify-content-between mx-1">
                    <p className="mb-0">
                      <b>{selectedVirtualNumbers?.length}</b> Numbers Selected
                    </p>
                    <p className="mb-0">
                      Total estimated cost per month:{' '}
                      <span className="fs-16px">₹ {totalPerMonthCost || '_'}/</span>
                      month
                    </p>
                  </div>

                  {selectedVirtualNumbers?.map((item) => (
                    <PuchaseNumberList
                      key={item.id}
                      rolesIcon="/assets/dots-icon.svg"
                      telNumber={item?.attributes?.number}
                      countryName={`${
                        virtualNumbers?.normalizedData?.country?.[item?.attributes?.country_id]
                          ?.attributes?.name || ''
                      } , ${
                        virtualNumbers?.normalizedData?.state?.[item?.attributes?.state_id]
                          ?.attributes?.name || ''
                      }`}
                      virtualType={item?.attributes?.type || '_'}
                      serviceProvider={`Region: ${item.region}`}
                      telNumberlink={`tel:${item?.number?.replace(/\D/g, '')}`}
                    />
                  ))}
                </div>
                <div className="col-lg-5 col-sm-12 mt-3 ps-3 scroll-custom pb-3 scroll-purchase ps-lg-5 ps-sm-0">
                  <div
                    id="couponWrap"
                    className={`${
                      isCouponApplied ? 'p-4 rounded bg-teal-green' : 'bg-dark-bg-gray p-4 rounded'
                    }`}
                  >
                    <label className="fw-medium fs-13px">Coupon Code</label>
                    <div className="coupon-code d-flex gap-2 align-items-center">
                      <div className="input-group py-12px">
                        <input
                          type="text"
                          className="form-control bg-white border-end-0 coupon-code-input"
                          aria-label="Text input with checkbox"
                          placeholder="Enter code"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          disabled={isCouponApplied || isLoading}
                        />
                        <div className="input-group-text border-start-0 bg-white" />
                      </div>

                      {isCouponApplied ? (
                        <button
                          type="button"
                          className="btn btn-outline-danger fw-medium fs-14px px-4 py-2"
                          onClick={handleRemoveCoupon}
                          disabled={isLoading}
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          id="couponApply"
                          className="btn bg-black fw-medium fs-14px text-white px-4 py-2"
                          onClick={handleApplyCoupon}
                          disabled={isLoading || !couponCode.trim()}
                        >
                          {isLoading ? 'Applying...' : 'Apply'}
                        </button>
                      )}
                    </div>

                    {couponMessage && (
                      <div className={`mt-2 ${isCouponApplied ? 'text-success' : 'text-danger'}`}>
                        <p className="mb-0 d-flex align-items-center gap-1 fw-medium">
                          {isCouponApplied ? (
                            <img src="/assets/codetick.svg" alt="Success" />
                          ) : (
                            <img src="/assets/error-red-icon.svg" alt="Error" />
                          )}
                          {couponMessage}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="coupon-section p-4 rounded mt-4">
                    <div className="row gy-1">
                      <div className="col-lg-8 col-sm-8 text-end">
                        <p className="mb-0 fs-13px">Subtotal</p>
                      </div>

                      <div className="col-lg-4 col-sm-4">
                        <h5 className="fs-16px fw-500">
                          ₹ {couponResponseData?.netCostPerMonth || totalPerMonthCost || '_'}
                        </h5>
                      </div>

                      {couponResponseData?.couponDiscount > 0 && (
                        <>
                          <div className="col-lg-8 col-sm-8 text-end">
                            <p className="mb-0 fs-13px">Coupon discount</p>
                          </div>

                          <div className="col-lg-4 col-sm-4">
                            <h5 className="fs-16px fw-500 text-success">
                              ₹ {couponResponseData?.couponDiscount}
                            </h5>
                          </div>
                        </>
                      )}

                      <div className="col-lg-8 col-sm-8 text-end">
                        <p className="mb-0 fs-13px">
                          GST ({couponResponseData?.gstPercentage || '_'}%)
                        </p>
                      </div>

                      <div className="col-lg-4 col-sm-4">
                        <h5 className="fs-14px fw-normal">
                          <span className="fs-16px fw-500">₹ {couponResponseData?.gst || '_'}</span>
                        </h5>
                      </div>

                      <div className="col-lg-8 col-sm-8 text-end">
                        <p className="mb-0 fs-13px">Net cost per month</p>
                      </div>

                      <div className="col-lg-4 col-sm-4">
                        <h5 className="fs-14px fw-normal">
                          <span className="fs-16px fw-500">
                            ₹ {couponResponseData?.netCostPerMonth || totalPerMonthCost || '_'}/
                          </span>
                          month
                        </h5>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3">
                    Once confirmed you will be charged ₹{' '}
                    {couponResponseData?.total ||
                      couponResponseData?.netCostPerMonth ||
                      totalPerMonthCost}{' '}
                    and monthly usage will be applicable to the base amount
                  </p>
                  <div className="d-flex align-items-start">
                    <div className="form-check me-2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="termsConditions"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                      />
                    </div>
                    <label className="form-check-label" htmlFor="termsConditions">
                      I Agree <a href="#/">terms and conditions</a> of CommVoice and{' '}
                      <a href="#/">Terms of regulatory department</a>
                    </label>
                  </div>

                  <div className="setting-buttons d-flex align-items-end mb-4 mt-4">
                    <Link
                      to="#/"
                      className={`btn bg-black fw-medium fs-14px text-white px-3 py-12px ${
                        !termsAccepted || selectedVirtualNumberIds.length === 0
                          ? 'disabled opacity-75'
                          : ''
                      }`}
                      id="proceed"
                      onClick={(e) => {
                        e.preventDefault();
                        handleCreateOrder('number');
                      }}
                      style={{
                        pointerEvents:
                          !termsAccepted || selectedVirtualNumberIds.length === 0 ? 'none' : 'auto',
                      }}
                    >
                      Proceed to Payment
                    </Link>
                    <Link
                      to="/comm-telephony/buy-virtual-number/"
                      className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                    >
                      Cancel
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default PurchaseSummary;
