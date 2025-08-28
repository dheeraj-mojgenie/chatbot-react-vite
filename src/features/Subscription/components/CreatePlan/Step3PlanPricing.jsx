/* eslint-disable implicit-arrow-linebreak */
import React, { useState, useEffect } from 'react';
import Checkbox from '../../../../common/components/forms/Checkbox';
import { getFormErrorMessage, isFormFieldValid } from '../../../../common/helpers/utils';

function Counter({ checked = false, checkbox = false, title = '', validity, id, formik, name }) {
  const buttonStyle = {
    width: '23px',
    height: '23px',
    backgroundColor: '#EAE8FC',
    top: '50%',
    transform: 'translateY(-50%)',
  };

  const checkdStyle = {
    ...buttonStyle,
    left: '8px',
  };

  const unCheckdStyle = {
    ...buttonStyle,
    left: '8px',
    pointerEvents: 'none',
  };

  // Initialize counter value from formik if available
  const [value, setValue] = useState(formik?.values[name] !== undefined ? formik.values[name] : 3);
  // Update formik value when counter changes
  useEffect(() => {
    if (formik && name && value !== formik.values[name]) {
      formik.setFieldValue(name, value);
    }
  }, [value]);

  // Sync with formik on mount
  useEffect(() => {
    if (formik?.values[name] !== undefined) {
      setValue(formik.values[name]);
    }
  }, []);

  const DecrementHandler = () => {
    if (value > 0) {
      setValue(value - 1);
    }
  };

  const IncrementHandler = () => {
    setValue(value + 1);
  };

  // Handle manual input change
  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue === '' || inputValue === '-') {
      setValue('');
    } else {
      const newValue = parseInt(inputValue, 10);
      if (!Number.isNaN(newValue)) {
        setValue(newValue >= 0 ? newValue : 0);
      }
    }
  };

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-2">
        <p className="m-0 fs-13px fw-regular">{title}</p>
        <div className={`${checkbox === false ? 'opacity-0' : ''}`}>
          <Checkbox title={validity} />
        </div>
      </div>
      <div className="position-relative">
        <div
          className="counter-button d-flex align-items-center justify-content-center rounded position-absolute cursor-pointer"
          style={checked === false ? checkdStyle : unCheckdStyle}
          onClick={DecrementHandler}
        >
          <img src="/assets/minus_blue.svg" alt="" />
        </div>
        <input
          type="number"
          className={`form-control ps-5 ${checked === false ? 'bg-white' : 'pe-none'}`}
          value={checked === true ? '' : value}
          onChange={handleInputChange}
          name={name}
          style={isFormFieldValid(formik, name) ? { border: '1px solid red' } : {}}
        />
        <div
          className="counter-button d-flex align-items-center justify-content-center rounded position-absolute cursor-pointer"
          style={{ ...checkdStyle, left: 'auto', right: '8px' }}
          onClick={IncrementHandler}
        >
          <img src="/assets/plus_blue.svg" alt="" />
        </div>
      </div>
      {getFormErrorMessage(formik, name)}
    </div>
  );
}

function Step3PlanPricing({ formik, checked = false }) {
  // Handle empty or invalid inputs for number fields
  const handleNumberInputChange = (e) => {
    const { name, value } = e.target;
    // Allow empty string for better UX during deletion
    if (value === '') {
      formik.setFieldValue(name, '');
    } else {
      const numValue = parseFloat(value);
      if (!Number.isNaN(numValue)) {
        formik.setFieldValue(name, numValue);
      }
    }
  };

  // Simplified pricing calculation
  useEffect(() => {
    if (formik) {
      const planRental = parseFloat(formik.values.planRental || 0);
      const planCredit = parseFloat(formik.values.planCredit || 0);
      const planTotal = planRental + planCredit;

      // Calculate prices for different billing cycles
      const calculatePrice = (months, discount) => {
        const discountValue = parseFloat(discount) || 0;
        return (planTotal * months * (1 - discountValue / 100)).toFixed(0);
      };

      // Update all prices at once
      formik.setFieldValue('monthlyFinalPrice', calculatePrice(1, formik.values.monthlyDiscount));
      formik.setFieldValue(
        'quarterlyFinalPrice',
        calculatePrice(3, formik.values.quarterlyDiscount)
      );
      formik.setFieldValue('yearlyFinalPrice', calculatePrice(12, formik.values.yearlyDiscount));
    }
  }, [
    formik?.values.planRental,
    formik?.values.planCredit,
    formik?.values.monthlyDiscount,
    formik?.values.quarterlyDiscount,
    formik?.values.yearlyDiscount,
  ]);

  const boxStyle = {
    boxShadow: '0px 2px 4px 0px #0000001F',
    border: '1px solid rgba(84, 103, 133, 0.25)',
  };

  // Format display values properly
  const getDisplayValue = (value) => {
    if (value === '' || value === undefined) return '';
    return value;
  };

  // Calculate plan total
  const getPlanTotal = () => {
    const planRental = parseFloat(formik?.values.planRental || 0);
    const planCredit = parseFloat(formik?.values.planCredit || 0);
    return (planRental + planCredit).toString();
  };

  return (
    <div>
      <h4 className="fs-14px fw-500 mb-3">Plan Pricing</h4>

      {/* Price Breakups Section */}
      <div className="rounded p-4" style={boxStyle}>
        <h4 className="fs-13px fw-500 mb-4">Price Breakups</h4>
        <div className="row">
          <div className="col-md-4">
            <Counter
              id="checkbox1"
              validity="Unlimited"
              title="Agents"
              checked={checked}
              formik={formik}
              name="agentsCount"
            />
          </div>
          <div className="col-md-4 mt-md-0 mt-4">
            <Counter
              id="checkbox2"
              validity="Unlimited"
              title="Virtual Numbers"
              checkbox={false}
              checked={false}
              formik={formik}
              name="virtualNumbersCount"
            />
          </div>
          <div className="col-md-4 mt-md-0 mt-4">
            <div />
          </div>
        </div>
      </div>

      {/* Tenure Section */}
      <div className="rounded p-4 mt-3" style={boxStyle}>
        <h4 className="fs-13px fw-500 mb-4">Tenure</h4>
        <div className="row">
          {/* Plan Rental */}
          <div className="col-md-4">
            <div>
              <label htmlFor="" className="fs-13px fw-regular mb-2">
                Plan Rental per Month
              </label>
              <div
                className="position-relative"
                style={
                  isFormFieldValid(formik, 'planRental')
                    ? { border: '1px solid red', borderRadius: '6px' }
                    : {}
                }
              >
                <span
                  className="fs-13px fw-regular position-absolute"
                  style={{ top: '50%', right: '8px', transform: 'translateY(-50%)' }}
                >
                  ₹
                </span>
                <input
                  type="text"
                  value={getDisplayValue(formik?.values.planRental)}
                  className="form-control bg-white"
                  onChange={handleNumberInputChange}
                  name="planRental"
                />
                <span
                  className="fw-500 position-absolute d-md-block d-none"
                  style={{ top: '50%', transform: 'translateY(-50%)', right: '-14px' }}
                >
                  +
                </span>
                <span
                  className="fw-500 position-absolute d-md-none d-block"
                  style={{ bottom: '-22px', left: '50%', transform: 'translateX(-50%)' }}
                >
                  +
                </span>
              </div>
            </div>
            {getFormErrorMessage(formik, 'planRental')}
          </div>

          {/* Plan Credit */}
          <div className="col-md-4 mt-md-0 mt-4">
            <div>
              <label htmlFor="" className="fs-13px fw-regular mb-2">
                Plan Credit
              </label>
              <div
                className="position-relative"
                style={
                  isFormFieldValid(formik, 'planCredit')
                    ? { border: '1px solid red', borderRadius: '6px' }
                    : {}
                }
              >
                <span
                  className="fs-13px fw-regular position-absolute"
                  style={{ top: '50%', right: '8px', transform: 'translateY(-50%)' }}
                >
                  ₹
                </span>
                <input
                  type="text"
                  value={getDisplayValue(
                    formik?.values.planCredit !== undefined ? formik.values.planCredit : '500'
                  )}
                  className="form-control bg-white"
                  onChange={handleNumberInputChange}
                  name="planCredit"
                />
                <span
                  className="fw-500 position-absolute d-md-block d-none"
                  style={{ top: '50%', transform: 'translateY(-50%)', right: '-14px' }}
                >
                  =
                </span>
                <span
                  className="fw-500 position-absolute d-md-none d-block"
                  style={{ bottom: '-22px', left: '50%', transform: 'translateX(-50%)' }}
                >
                  =
                </span>
              </div>
            </div>
            {getFormErrorMessage(formik, 'planCredit')}
          </div>

          {/* Plan Total */}
          <div className="col-md-4 mt-md-0 mt-4">
            <div>
              <label htmlFor="" className="fs-13px fw-regular mb-2">
                Plan Total per Month
              </label>
              <div className="position-relative">
                <span
                  className="fs-13px fw-regular position-absolute"
                  style={{ top: '50%', right: '8px', transform: 'translateY(-50%)' }}
                >
                  ₹
                </span>
                <input
                  type="text"
                  value={getPlanTotal()}
                  className="form-control pe-none"
                  readOnly
                />
              </div>
              <p className="fs-13px fw-regular mt-2 mb-0">(Excluding Tax)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Billing Cycle Section */}
      <div className="rounded p-4 mt-3" style={boxStyle}>
        <h4 className="fs-13px fw-500 mb-4">Billing Cycle</h4>

        {/* Desktop View */}
        <div className="d-md-block d-none">
          <div className="mt-3 row">
            <div className="col-md-4">
              <label className="fs-13px fw-normal" htmlFor="">
                Billing Frequency
              </label>
            </div>
            <div className="col-md-4">
              <label className="fs-13px fw-normal" htmlFor="">
                % of Discount
              </label>
            </div>
            <div className="col-md-4">
              <label className="fs-13px fw-normal" htmlFor="">
                Final Plan Price
              </label>
            </div>
          </div>

          {/* Monthly Row */}
          <div className="row mt-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control border-0 pe-none"
                value="Monthly"
                readOnly
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control bg-white"
                value={getDisplayValue(formik?.values.monthlyDiscount)}
                onChange={handleNumberInputChange}
                name="monthlyDiscount"
                style={
                  isFormFieldValid(formik, 'monthlyDiscount') ? { border: '1px solid red' } : {}
                }
              />
              {getFormErrorMessage(formik, 'monthlyDiscount')}
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control border-0 pe-none"
                value={`₹${formik?.values.monthlyFinalPrice || '0'}`}
                readOnly
              />
            </div>
          </div>

          {/* Quarterly Row */}
          <div className="row mt-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control border-0 pe-none"
                value="Quarterly"
                readOnly
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control bg-white"
                value={getDisplayValue(formik?.values.quarterlyDiscount)}
                onChange={handleNumberInputChange}
                name="quarterlyDiscount"
                style={
                  isFormFieldValid(formik, 'quarterlyDiscount') ? { border: '1px solid red' } : {}
                }
              />
              {getFormErrorMessage(formik, 'quarterlyDiscount')}
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control border-0 pe-none"
                value={`₹${formik?.values.quarterlyFinalPrice || '0'}`}
                readOnly
              />
            </div>
          </div>

          {/* Yearly Row */}
          <div className="row mt-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control border-0 pe-none"
                value="Yearly"
                readOnly
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control bg-white"
                value={getDisplayValue(formik?.values.yearlyDiscount)}
                onChange={handleNumberInputChange}
                name="yearlyDiscount"
                style={
                  isFormFieldValid(formik, 'yearlyDiscount') ? { border: '1px solid red' } : {}
                }
              />
              {getFormErrorMessage(formik, 'yearlyDiscount')}
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control border-0 pe-none"
                value={`₹${formik?.values.yearlyFinalPrice || '0'}`}
                readOnly
              />
              <p className="fs-13px fw-regular mt-2 mb-0">(Excluding Tax)</p>
            </div>
          </div>
        </div>

        {/* Mobile View */}
        <div className="d-md-none d-block">
          {/* Monthly Section */}
          <div className="row mt-3">
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  Billing Frequency
                </label>
                <input
                  type="text"
                  className="form-control border-0 pe-none"
                  value="Monthly"
                  readOnly
                />
              </div>
            </div>
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  % of Discount
                </label>
                <input
                  type="text"
                  className="form-control bg-white"
                  value={getDisplayValue(formik?.values.monthlyDiscount)}
                  onChange={handleNumberInputChange}
                  name="monthlyDiscount"
                  style={
                    isFormFieldValid(formik, 'monthlyDiscount') ? { border: '1px solid red' } : {}
                  }
                />
                {getFormErrorMessage(formik, 'monthlyDiscount')}
              </div>
            </div>
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  Final Plan Price
                </label>
                <input
                  type="text"
                  className="form-control border-0 pe-none"
                  value={`₹${formik?.values.monthlyFinalPrice || '0'}`}
                  readOnly
                />
                <p className="fs-13px fw-regular mt-2 mb-0">(Excluding Tax)</p>
              </div>
            </div>
          </div>

          {/* Quarterly Section */}
          <div className="row mt-3">
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  Billing Frequency
                </label>
                <input
                  type="text"
                  className="form-control border-0 pe-none"
                  value="Quarterly"
                  readOnly
                />
              </div>
            </div>
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  % of Discount
                </label>
                <input
                  type="text"
                  className="form-control bg-white"
                  value={getDisplayValue(formik?.values.quarterlyDiscount)}
                  onChange={handleNumberInputChange}
                  name="quarterlyDiscount"
                  style={
                    isFormFieldValid(formik, 'quarterlyDiscount') ? { border: '1px solid red' } : {}
                  }
                />
                {getFormErrorMessage(formik, 'quarterlyDiscount')}
              </div>
            </div>
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  Final Plan Price
                </label>
                <input
                  type="text"
                  className="form-control border-0 pe-none"
                  value={`₹${formik?.values.quarterlyFinalPrice || '0'}`}
                  readOnly
                />
                <p className="fs-13px fw-regular mt-2 mb-0">(Excluding Tax)</p>
              </div>
            </div>
          </div>

          {/* Yearly Section */}
          <div className="row mt-3">
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  Billing Frequency
                </label>
                <input
                  type="text"
                  className="form-control border-0 pe-none"
                  value="Yearly"
                  readOnly
                />
              </div>
            </div>
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  % of Discount
                </label>
                <input
                  type="text"
                  className="form-control bg-white"
                  value={getDisplayValue(formik?.values.yearlyDiscount)}
                  onChange={handleNumberInputChange}
                  name="yearlyDiscount"
                  style={
                    isFormFieldValid(formik, 'yearlyDiscount') ? { border: '1px solid red' } : {}
                  }
                />
                {getFormErrorMessage(formik, 'yearlyDiscount')}
              </div>
            </div>
            <div className="col-12 mb-3">
              <div>
                <label htmlFor="" className="fs-13px fw-normal mb-2">
                  Final Plan Price
                </label>
                <input
                  type="text"
                  className="form-control border-0 pe-none"
                  value={`₹${formik?.values.yearlyFinalPrice || '0'}`}
                  readOnly
                />
                <p className="fs-13px fw-regular mt-2 mb-0">(Excluding Tax)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Step3PlanPricing;
