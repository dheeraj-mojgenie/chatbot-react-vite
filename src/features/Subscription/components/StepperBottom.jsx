import React from 'react';

function StepperBottom({
  formik,
  currentStep,
  handleUpdateNavigation,
  handleBackFormAction,
  handleCancelFormAction,
}) {
  if (currentStep === 1) {
    return (
      <>
        <button
          type="button"
          className="button__black__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center text-white"
          onClick={() => {
            formik.setFieldValue('formActionType', 'next');
            formik.handleSubmit();
          }}
        >
          Next
        </button>
        <a
          type="button"
          href="#/"
          className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
          onClick={(e) => {
            e.preventDefault();
            formik.setFieldValue('formActionType', 'cancel');
            handleCancelFormAction();
          }}
        >
          Cancel
        </a>
      </>
    );
  }
  if (currentStep === 2) {
    return (
      <>
        <button
          type="button"
          className="button__black__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center text-white"
          onClick={() => {
            formik.setFieldValue('formActionType', 'next');
            formik.handleSubmit();
          }}
        >
          Next
        </button>

        <button
          type="button"
          className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
          onClick={() => {
            formik.setFieldValue('formActionType', 'back');
            handleBackFormAction();
          }}
        >
          Back
        </button>
        <a
          type="button"
          className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            formik.setFieldValue('formActionType', 'cancel');
            handleCancelFormAction();
          }}
        >
          Cancel
        </a>
      </>
    );
  }
  if (currentStep === 3) {
    return (
      <>
        <button
          type="button"
          className="button__black__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center text-white"
          onClick={() => {
            formik.setFieldValue('formActionType', 'next');
            formik.handleSubmit();
          }}
        >
          Next
        </button>

        <button
          type="button"
          className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
          onClick={() => {
            formik.setFieldValue('formActionType', 'back');
            handleBackFormAction();
          }}
        >
          Back
        </button>
        <a
          type="button"
          className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            formik.setFieldValue('formActionType', 'cancel');
            handleCancelFormAction();
          }}
        >
          Cancel
        </a>
      </>
    );
  }
  if (currentStep === 4) {
    return (
      <>
        <button
          type="button"
          className="button__black__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center text-white"
          onClick={() => {
            formik.setFieldValue('formActionType', 'create');
            formik.handleSubmit();
          }}
        >
          Create
        </button>

        <button
          type="button"
          className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
          onClick={() => {
            formik.setFieldValue('formActionType', 'back');
            handleBackFormAction();
          }}
        >
          Back
        </button>
        <a
          type="button"
          className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            formik.setFieldValue('formActionType', 'cancel');
            handleCancelFormAction();
          }}
        >
          Cancel
        </a>
      </>
    );
  }
  return <div>StepperBottom</div>;
}

export default StepperBottom;
