/* eslint-disable indent */
import React from 'react';
import { getFormErrorMessage, isFormFieldValid } from '../../../../common/helpers/utils';
import ProductSelection from './ProductSelection';
import SelectboxNew from '../SelectboxNew';

const PRODUCTS = [
  { id: 1, name: 'Comm voice', value: 'comm-voice', disable: false },
  { id: 2, name: 'Comm chat', value: 'comm-chat', disable: true },
  { id: 3, name: 'Comm desk', value: 'comm-desk', disable: true },
  { id: 4, name: 'Comm campaign', value: 'comm-campaign', disable: true },
];

function Step1PlanDetails({ formik, countries = [] }) {
  function convertCountries(data) {
    const result = [
      { id: 0, label: 'select', value: '' },
      ...data.map((item, index) => ({
        id: index + 1,
        label: item.attributes.name,
        value: Number(item.id),
      })),
    ];
    return result;
  }
  const handleProductSelectionChange = (updatedProductIds = []) => {
    formik.setFieldValue('assignProductId', updatedProductIds);
  };

  return (
    <div>
      <h4 className="fs-14px fw-500 mt-0 mb-4 pt-2">Plan Details</h4>

      <div className="row mb-3">
        <div className="col-sm-6">
          <div>
            <label className="fs-13px fw-regular mb-2">Plan Name</label>
            <input
              type="text"
              placeholder="Plan Name"
              className="form-control bg-white"
              name="planName"
              value={formik.values.planName}
              onChange={formik.handleChange}
              style={isFormFieldValid(formik, 'planName') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'planName')}
          </div>
        </div>
        <div className="col-sm-6 mt-sm-0 mt-3">
          <div>
            <label className="fs-13px fw-regular mb-2">Country</label>
            <SelectboxNew
              options={convertCountries(countries) || []}
              isError={isFormFieldValid(formik, 'country')}
              placeholder="Select country"
              value={formik.values.country}
              onClick={(country) => {
                formik.setFieldValue('country', country?.id);
              }}
            />
            {getFormErrorMessage(formik, 'country')}
          </div>
        </div>
      </div>
      <div className="mb-3">
        <ProductSelection
          label="Assign Products"
          options={PRODUCTS}
          selectedProductIds={formik?.values?.assignProductId || []}
          onProductSelectionChange={handleProductSelectionChange}
          isError={isFormFieldValid(formik, 'assignProductId')}
        />
        {getFormErrorMessage(formik, 'assignProductId')}
      </div>
      <div className="">
        <label className="fs-13px fw-regular mb-2">Description</label>
        <textarea
          type="text"
          placeholder="Sample plan description"
          className="form-control bg-white"
          name="planDescription"
          value={formik.values.planDescription}
          onChange={formik.handleChange}
          style={
            isFormFieldValid(formik, 'planDescription')
              ? { height: '70px', border: '1px solid red' }
              : { height: '70px' }
          }
        />
        {getFormErrorMessage(formik, 'planDescription')}
      </div>
      <div className="mt-3">
        <label className="fs-13px fw-regular mb-2">Remarks</label>
        <textarea
          type="text"
          name="planRemarks"
          value={formik.values.planRemarks}
          onChange={formik.handleChange}
          placeholder="Sample plan remarks"
          className="form-control bg-white"
          style={
            isFormFieldValid(formik, 'planRemarks')
              ? { height: '70px', border: '1px solid red' }
              : { height: '70px' }
          }
        />
        {getFormErrorMessage(formik, 'planRemarks')}
      </div>
    </div>
  );
}

export default Step1PlanDetails;
