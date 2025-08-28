import React from 'react';
import InputForm from '../../../Common/inputForm';
import Selectbox from '../../../Common/Selectbox';

function EditBillingCanvas() {
  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="editBillingOffcanvas"
      aria-labelledby="offcanvasRightLabel"
      style={{ maxWidth: '680px', width: '100%' }}
    >
      <div className="offcanvas-header pb-0 subscribe__one px-4 pt-4">
        <h5 id="offcanvasRightLabel">Edit Billing Details</h5>
        <button
          type="button"
          className="btn-close text-reset"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>
      <div className="offcanvas-header pb-0 subscribe__two d-none px-4 pt-4">
        <h5 id="offcanvasRightLabel">
          <img
            className="me-2 subscribe__cancel__button cursor-pointer"
            src="/analytics__images/back__arrow.svg"
            alt=""
          />
          <span>Add Subscription</span>
        </h5>
        <button
          type="button"
          className="btn-close text-reset"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>

      <div className="offcanvas-body pt-0 px-4">
        <div className="mt-3">
          <label htmlFor="" className="mb-2">
            Tenant
          </label>
          <input type="text" className="form-control pe-none" value="Nanotech Systems" />
        </div>
        <div className="row mt-3">
          <div className="col-12 col-lg-6">
            <InputForm label="GST Number" id="GSTNumber" value="65256354435" type="text" />
          </div>
          <div className="col-12 col-lg-6 mt-3 mt-lg-0">
            <InputForm label="PAN Number" id="panNumber" value="AAGTD4909E" type="text" />
          </div>
        </div>
        <div className="mt-3">
          <InputForm
            label="Address Line 1"
            id="addressLine1"
            value="Nanotech Systems, Section-1"
            type="text"
          />
        </div>
        <div className="mt-3">
          <InputForm
            label="Address Line 2"
            id="addressLine2"
            value="Mariana Tower, Infopark"
            type="text"
          />
        </div>
        <div className="row mt-3">
          <div className="col-12 col-lg-6">
            <InputForm label="City" id="city" value="Kochi" type="text" />
          </div>
          <div className="col-12 col-lg-6 mt-3 mt-lg-0">
            <InputForm label="Country" id="Country" value="India" type="text" />
          </div>
        </div>
        <div className="row mt-3">
          <div className="col-12 col-lg-6">
            <div>
              <Selectbox label="State" options={['State-1', 'State-2', 'State-3', 'State-4']} />
            </div>
          </div>
          <div className="col-12 col-lg-6 mt-3 mt-lg-0">
            <InputForm label="Zip Code" id="zip" value="682030" type="text" />
          </div>
        </div>

        <div className="d-flex gap-3 pt-4">
          <button
            type="button"
            className="button__black"
            data-bs-dismiss="offcanvas"
            id="edit-bill-button"
          >
            Save
          </button>

          <button
            type="button"
            className="button__white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditBillingCanvas;
