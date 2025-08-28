import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../../../store';

function EditTemplateHeader({ formik, onSubmit, setToastAction, setActiveMobilePreview }) {
  const { editInvoice } = useStore();

  const handleValidatedValues = async () => {
    if (!formik) return;
    const touchedFields = Object.keys(formik.values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    formik.setTouched(touchedFields, true);
    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      setToastAction({
        isVisible: true,
        message: 'Please fix validation errors',
        type: 'error',
      });
      return;
    }
    onSubmit();
  };

  const invoiceType = editInvoice?.type === 'Usage Invoice' ? 'Usage' : 'Purchase';

  return (
    <div
      className="p-2 px-3 shadow-1 d-flex flex-sm-row flex-column align-items-sm-center justify-content-between bg-white gap-3 mb-lg-0 mb-3"
      style={{ borderRadius: '4px', borderBottomLeftRadius: '0px' }}
    >
      <div className="d-flex align-items-center gap-3">
        <div>
          <Link to="/gsoft-admin/invoice-and-payments" className="boxed-icon">
            <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="Back" />
          </Link>
        </div>
        <h4 className="fs-15px fw-500 m-0">Edit Template - {invoiceType} Invoice</h4>
      </div>
      <div className="d-flex align-items-center gap-3 justify-content-between">
        <div className="d-flex align-items-center gap-3">
          <button type="button" className="button__black" onClick={handleValidatedValues}>
            Save
          </button>
          <Link to="/gsoft-admin/invoice-and-payments" className="button__white">
            Cancel
          </Link>
        </div>
        <button
          type="button"
          className="button-blue-white d-lg-none clickable-menu-item"
          onClick={() => setActiveMobilePreview(true)}
        >
          Preview
        </button>
        <button
          type="button"
          className="button__black d-lg-none"
          id="back-button"
          onClick={() => setActiveMobilePreview(false)}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default EditTemplateHeader;
