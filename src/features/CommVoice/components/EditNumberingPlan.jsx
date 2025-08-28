/* eslint-disable max-len */
import React, { useState, useEffect } from 'react';
import CheckboxTickChat from '../../../common/components/forms/CheckboxTIckChat';
import Input from '../../../common/components/forms/Input';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';
import '../../../styles/formvalidation.css';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';

function EditNumberingPlan({ show, onClose, formik, planDetails, loding }) {
  const [isToggleActive, setIsToggleActive] = useState({
    isVisible: false,
    selectedOption: 'select',
    selectedTitle: 'select',
  });

  const handleClose = () => {
    setIsToggleActive({
      isVisible: false,
      selectedOption: 'select',
      selectedTitle: 'select',
    });
    formik.resetForm();
    onClose();
  };

  useEffect(() => {
    if (planDetails?.name) {
      formik.setFieldValue('planName', planDetails.name);
      formik.setFieldValue('numberType', planDetails.numberType);
      formik.setFieldValue('enable', planDetails.enable);
      setIsToggleActive({
        isVisible: false,
        selectedOption: planDetails.numberType,
        selectedTitle: planDetails.numberType === 'did' ? 'DID' : 'Toll free',
      });
    }
  }, [planDetails]);
  if (show) {
    return (
      <Modal width="470px" id="editPlanModal" show={show}>
        <div className="d-flex justify-content-between">
          <p className="fs-16px text-primary fw-medium">Edit Numbering Plan</p>
          <ModalClose onClose={handleClose} />
        </div>

        <div className="row gx-5">
          <div className="col-lg-12 col-sm-12">
            <Input
              label="Plan name"
              id="planName"
              type="text"
              placeholder="Uninor_DID_test"
              name="planName"
              onChange={formik.handleChange}
              value={formik?.values?.planName}
              style={isFormFieldValid(formik, 'planName') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'planName')}{' '}
          </div>
          <div className="col-lg-12 col-sm-12">
            <div className="mt-3">
              <label className="text-primary mb-2">Number Type</label>
              <div
                className="select bg-input-gray"
                style={isFormFieldValid(formik, 'numberType') ? { border: '1px solid red' } : {}}
              >
                <div
                  className="selectBtn"
                  data-type={isToggleActive.selectedOption}
                  onClick={() => {
                    setIsToggleActive({
                      ...isToggleActive,
                      isVisible: !isToggleActive.isVisible,
                    });
                  }}
                >
                  {isToggleActive.selectedTitle}
                </div>

                <div
                  className={`selectDropdown ${isToggleActive.isVisible ? 'toggle' : ''}`}
                  style={isToggleActive.isVisible ? {} : { zIndex: '1' }}
                >
                  <div
                    className="option"
                    data-type="firstOption"
                    onClick={() => {
                      formik.setFieldValue('numberType', 'did');

                      setIsToggleActive({
                        isVisible: false,
                        selectedOption: 'firstOption',
                        selectedTitle: 'DID',
                      });
                    }}
                  >
                    DID
                  </div>
                  <div
                    className="option"
                    data-type="secondOption"
                    onClick={() => {
                      formik.setFieldValue('numberType', 'tf');
                      setIsToggleActive({
                        isVisible: false,
                        selectedOption: 'secondOption',
                        selectedTitle: 'Toll free',
                      });
                    }}
                  >
                    Toll free
                  </div>
                </div>
              </div>
              {getFormErrorMessage(formik, 'numberType')}
            </div>
          </div>
          <div className="d-flex gap-2 mt-2">
            <p className="mb-0 d-flex">Enable</p>
            <CheckboxTickChat
              checkid="activeId"
              title=""
              onChange={() => {}}
              onClick={() => {
                formik.setFieldValue('enable', !formik?.values?.enable);
              }}
              active={formik?.values?.enable}
            />
          </div>
        </div>

        <div className="d-flex align-items-center gap-3 border-0 ps-0 mt-4">
          <a
            href="#/"
            id="editPlanButton"
            role="button"
            className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
            onClick={(e) => {
              e.preventDefault();
              formik.handleSubmit();
            }}
            disabled={loding}
          >
            {loding ? 'Saving...' : 'Save Plan'}
          </a>

          <button
            type="button"
            className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
            data-bs-dismiss="modal"
            onClick={() => {
              handleClose();
            }}
          >
            Cancel
          </button>
        </div>
      </Modal>
    );
  }
  return null;
}

export default EditNumberingPlan;
