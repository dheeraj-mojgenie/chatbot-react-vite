/* eslint-disable no-nested-ternary */
/* eslint-disable indent */
import React, { useState } from 'react';

function Subscription({ formik, plansData, featuresData, duration = 'Monthly' }) {
  const [expandedFeatures, setExpandedFeatures] = useState({});

  const getFeatureName = (id) => {
    const productFeature = featuresData?.find((pf) => parseInt(pf.id, 10) === id);
    return productFeature?.attributes?.feature_name;
  };

  const toggleFeatures = (index) => {
    setExpandedFeatures((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handlePlanSelection = async (planId) => {
    try {
      await formik.setFieldValue('uploadKYC', planId);
      const isValid = await formik.validateForm();
      if (!isValid || Object.keys(isValid).length === 0) {
        formik.submitForm();
      }
    } catch (error) {
      alert('Failed to select plan. Please try again.');
    }
  };

  const calculatePrice = (plan) => {
    const basePrice = plan?.attributes?.monthly_rent || 0;
    let price = basePrice;
    let displayText = '/month';
    if (duration === 'Monthly') {
      const discount = plan?.attributes?.monthly_discount || 0;
      price = basePrice - (basePrice * discount) / 100;
    } else if (duration === 'Quarterly') {
      price = basePrice * 3;
      displayText = '/quarter';
      const discount = parseFloat(plan?.attributes?.quarterly_discount) || 0;
      price -= (price * discount) / 100;
    } else if (duration === 'Yearly') {
      price = basePrice * 12;
      displayText = '/year';
      const discount = plan?.attributes?.yearly_discount || 0;
      price -= (price * discount) / 100;
    }
    return { price: price.toFixed(2), displayText };
  };

  if (plansData.isLoading) {
    return <div>Loading plans...</div>;
  }

  if (plansData.data.length === 0) {
    return <div>No subscription plans available.</div>;
  }

  return (
    <div>
      {plansData.data.map((item, index) => {
        const { price, displayText } = calculatePrice(item);

        return (
          <div
            className="rounded-2 p-4 mb-3"
            key={index}
            style={{
              border:
                formik.values.uploadKYC === item?.id
                  ? '1px solid rgb(100, 93, 246)'
                  : formik.submitCount > 0 && formik.errors.uploadKYC
                  ? '1px solid red'
                  : '1px solid #C3CEE9',
              boxShadow: '0px 2px 4px 0px #0000001F',
              backgroundColor: formik.values?.uploadKYC === item?.id ? '#F8FAFF' : 'white',
            }}
            onClick={(e) => {
              e.preventDefault();
              formik.setFieldValue('uploadKYC', item?.id);
            }}
          >
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-3">
                <div>
                  <img src={item?.attributes?.image} alt="icon" />
                </div>
                <div>
                  <h4 className="fs-14px fw-500 m-0">{item?.attributes?.name}</h4>
                </div>
              </div>
              <div>
                <h4 className="fs-14px m-0 fw-500">
                  ₹{price}
                  <span className="fw-normal text-secondary">{displayText}</span>
                </h4>
              </div>
            </div>

            <ul className="p-0 m-0 d-flex gap-2 align-items-center flex-wrap">
              <li
                className="text-secondary px-2 py-1 fs-13px rounded-2"
                style={{ backgroundColor: '#E9F1FE' }}
              >
                Agent: <span className="text-primary">{item?.attributes?.addon_agent}</span>
              </li>
              <li
                className="text-secondary px-2 py-1 fs-13px rounded-2"
                style={{ backgroundColor: '#E9F1FE' }}
              >
                Virtual number:{' '}
                <span className="text-primary">{item?.attributes?.number_count}</span>
              </li>
              <li className="text-secondary px-2 py-1 fs-13px">
                |{' '}
                <span className="text-primary fw-500">
                  ₹{item?.attributes?.freeMinutes || '___'}
                </span>{' '}
                usage free
              </li>
            </ul>

            <div className="d-flex align-items-center justify-content-between mt-3 flex-wrap">
              <p className="fs-13px m-0">
                {duration === 'Monthly'
                  ? 'Per Month'
                  : duration === 'Quarterly'
                  ? 'Per Quarter'
                  : 'Per Year'}{' '}
                + Pay/min billed {duration}
              </p>
              <div className="d-flex align-items-center gap-3">
                {item?.features?.length > 0 && (
                  <button
                    type="button"
                    className="p-0 m-0 border-0 bg-white color-blue-active fs-13px"
                    onClick={() => toggleFeatures(index)}
                  >
                    {expandedFeatures[index] ? 'Hide Features' : 'Show Features'}
                  </button>
                )}
                <button
                  type="button"
                  className={`button__white ${
                    formik.values.uploadKYC === item?.attributes?.id ? 'color-blue-active' : ''
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handlePlanSelection(item?.id);
                  }}
                >
                  Select Plan
                </button>
              </div>
            </div>

            {expandedFeatures[index] && (
              <ul className="p-4 ps-5 rounded mt-3 row" style={{ backgroundColor: '#EBEFFF' }}>
                {item?.features?.map((feature, featureIndex) => (
                  <li
                    className="col-lg-4 col-md-6 mb-2"
                    style={{ listStyle: 'disc' }}
                    key={featureIndex}
                  >
                    {getFeatureName(feature?.attributes?.feature_id)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Subscription;
