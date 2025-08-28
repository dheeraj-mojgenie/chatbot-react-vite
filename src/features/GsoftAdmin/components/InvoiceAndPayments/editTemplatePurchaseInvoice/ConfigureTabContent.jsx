/* eslint-disable no-confusing-arrow */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable function-paren-newline */
import React, { useCallback } from 'react';
import useStore from '../../../store';
import ConfigureList from './ConfigureList';
import SelectBoxNew from '../../Common/SelectBoxNew';
import RadioButtonCircleUnchecked from '../../Common/RadioButtonCircleUnchecked';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';

const BENEFICIARY_BANK_ACCOUNT = ['ICICI4567890-67890', 'HDFC1234567-12345'];
const INVOICE_SEQUENCE = ['62309', '62310'];
const ADVANCED_LEDGER = ['Advance Ledger-1', 'Advance Ledger-2'];

function ConfigureTabContent({ formik, setToastAction }) {
  const { editInvoice } = useStore();

  const handleSelectboxChange = useCallback(
    (type, value) => {
      formik.setFieldValue(type, value);
    },
    [formik]
  );

  const handleColumnStatusUpdate = useCallback(
    (id, isSelected) => {
      const updatedColumns = formik.values.invoice_columns.map((col) =>
        col.id === id ? { ...col, checked: isSelected } : col
      );
      formik.setFieldValue('invoice_columns', updatedColumns);
    },
    [formik]
  );

  const handleColumnNameUpdate = useCallback(
    (id, newDescription) => {
      const updatedColumns = formik.values.invoice_columns.map((col) =>
        col.id === id ? { ...col, name: newDescription } : col
      );
      formik.setFieldValue('invoice_columns', updatedColumns);
      setToastAction({ isVisible: true, message: 'Successfully Updated', type: 'success' });
    },
    [formik]
  );

  return (
    <div>
      <div className="mb-3">
        <p className="fs-13px fw-normal mb-2">Template Name</p>
        <input
          type="text"
          className="form-control bg-white"
          name="template_name"
          onChange={formik.handleChange}
          value={formik?.values?.template_name}
          style={isFormFieldValid(formik, 'template_name') ? { border: '1px solid red' } : {}}
        />
        {getFormErrorMessage(formik, 'template_name')}
      </div>
      {editInvoice?.type === 'usage' && (
        <div className="mb-3">
          <p className="fs-13px fw-normal mb-2">Billing Period</p>
          <div className="row">
            <div className="col-lg-6 mb-2">
              <RadioButtonCircleUnchecked
                id="month_start_radio"
                name="usage-radio"
                title="Start of every Month"
                checked={formik.values?.billing_period === 'start'}
                onChange={() => formik.setFieldValue('billing_period', 'start')}
              />
            </div>
            <div className="col-lg-6 mb-2">
              <RadioButtonCircleUnchecked
                id="month_end_radio"
                name="usage-radio"
                title="End of every Month"
                checked={formik.values?.billing_period === 'end'}
                onChange={() => formik.setFieldValue('billing_period', 'end')}
              />
            </div>
          </div>
          <div className="p-3 rounded" style={{ backgroundColor: '#E9F1FE' }}>
            <p className="color-blue-active fs-13px m-0">
              Invoice will be generated and published on{' '}
              {formik.values?.billing_period ? 'start' : 'end'} of every month
            </p>
          </div>
        </div>
      )}
      <div className="mb-3">
        <p className="fs-13px fw-normal mb-2">Beneficiary Bank Account</p>
        <SelectBoxNew
          className={
            formik.touched?.beneficiary_bank_account && formik.errors?.beneficiary_bank_account
              ? 'is-invalid'
              : ''
          }
          disabled={formik.values?.beneficiary_bank_account === 'Select Account'}
          selected={formik.values?.beneficiary_bank_account || 'Select Account'}
          options={BENEFICIARY_BANK_ACCOUNT}
          onSelect={(value) => handleSelectboxChange('beneficiary_bank_account', value)}
          formik={formik}
        />
        {getFormErrorMessage(formik, 'beneficiary_bank_account')}
      </div>
      <div className="mb-3">
        <p className="fs-13px fw-normal mb-2">Invoice Sequence</p>
        <SelectBoxNew
          className={
            formik.touched?.invoice_sequence && formik.errors?.invoice_sequence ? 'is-invalid' : ''
          }
          disabled={formik.values?.invoice_sequence === 'Select Sequence'}
          selected={formik.values?.invoice_sequence || 'Select Sequence'}
          options={INVOICE_SEQUENCE}
          onSelect={(value) => handleSelectboxChange('invoice_sequence', value)}
          formik={formik}
        />
        {getFormErrorMessage(formik, 'invoice_sequence')}
      </div>
      <div className="mb-3">
        <p className="fs-13px fw-normal mb-2">Advanced Ledger</p>
        <SelectBoxNew
          className={
            formik.touched?.advanced_ledger && formik.errors?.advanced_ledger ? 'is-invalid' : ''
          }
          disabled={formik.values?.advanced_ledger === 'Select Ledger'}
          selected={formik.values?.advanced_ledger || 'Select Ledger'}
          options={ADVANCED_LEDGER}
          onSelect={(value) => handleSelectboxChange('advanced_ledger', value)}
          formik={formik}
        />
        {getFormErrorMessage(formik, 'advanced_ledger')}
      </div>
      <div className="mt-4">
        <h4 className="fs-13px fw-500 mb-3">Invoice Column Selection</h4>
        {formik.values?.invoice_columns?.map(({ id, name, checked }) => (
          <ConfigureList
            key={id}
            columnId={id}
            checked={checked}
            columnName={name}
            handleColumnStatusUpdate={handleColumnStatusUpdate}
            handleColumnNameUpdate={handleColumnNameUpdate}
          />
        ))}
      </div>
    </div>
  );
}

export default ConfigureTabContent;
