import React from 'react';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';
import RadioLabelImage from '../../../common/components/forms/RadioLabelImage';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';

function AddLabelModel() {
  return (
    <Modal width="535px" id="addLabelModal">
      <div className="d-flex justify-content-between">
        <p className="fs-16px text-primary fw-medium mb-24px">Add label</p>
        <ModalClose />
      </div>
      <p className="text-primary mb-2">
        Get started with creating your bot and its initial configuration.
      </p>
      <div className="scroll-custom label-scroll">
        {/* <!-- accordion 1 starts --> */}
        <div className="label-accordion">
          <div className="accordion accordion-custom-right mt-2" id="accordionLabel">
            <div className="accordion-item acc-card bg-white border-0 fs-13px position-relative">
              <div
                className="accordion-header bg-white d-flex align-items-center mt-4"
                id="headingUpdate"
              >
                <div className="w-100">
                  <input
                    id="chat-label-input"
                    className="radio-tick"
                    name="radio-label"
                    type="radio"
                    checked
                    readOnly
                  />
                  <label htmlFor="chat-label-input" className="radio-tick-label text-primary">
                    <img className="px-3" src="/assets/label-light.svg" alt="" />
                    Label_2023_submission
                  </label>
                </div>
                <a
                  className="accordion-button head bg-white p-0"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#chat-label"
                  aria-expanded="true"
                  aria-controls="chat-label"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                />
              </div>
              <div
                id="chat-label"
                className="accordion-collapse collapse show"
                aria-labelledby="headingUpdate"
                data-bs-parent="#accordionLabel"
              >
                <div className="accordion-body acc-card-content ps-5 pe-0">
                  <div className="d-flex align-item-center p-12px bg-ghost-white-light rounded mb-3">
                    <RadioLabelImage
                      id="cat-1"
                      title="Subcategory 1"
                      name="submission"
                      icon="/assets/subcat-icon.svg"
                    />
                  </div>
                  <div className="d-flex align-item-center p-12px bg-ghost-white-light rounded mb-3">
                    <RadioLabelImage
                      id="cat-2"
                      title="Subcategory 2"
                      name="submission"
                      icon="/assets/subcat-icon.svg"
                    />
                  </div>
                  <div className="d-flex align-item-center p-12px bg-ghost-white-light rounded mb-3">
                    <RadioLabelImage
                      id="cat-3"
                      title="Subcategory 3"
                      name="submission"
                      icon="/assets/subcat-icon.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- accordion 1 ends --> */}

        {/* <!-- accordion 2 starts --> */}
        <div className="label-accordion">
          <div className="accordion accordion-custom-right mt-2" id="accordionResolve">
            <div className="accordion-item acc-card bg-white border-0 fs-13px position-relative">
              <div
                className="accordion-header bg-white d-flex align-items-center mt-4"
                id="headingUpdate"
              >
                <div className="w-100">
                  <input
                    id="customerSupport2"
                    className="radio-tick"
                    name="radio-label"
                    type="radio"
                  />
                  <label htmlFor="customerSupport2" className="radio-tick-label text-primary">
                    <img className="px-3" src="/assets/label-light.svg" alt="" />
                    Label_kochi_resolved
                  </label>
                </div>
                <a
                  className="accordion-button collapsed head d-flex align-items-center bg-white p-0"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#chat-resolve"
                  aria-expanded="false"
                  aria-controls="chat-resolve"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                />
              </div>
              <div
                id="chat-resolve"
                className="accordion-collapse collapse"
                aria-labelledby="headingUpdate"
                data-bs-parent="#accordionResolve"
              >
                <div className="accordion-body acc-card-content ps-5 pe-0">
                  <div className="d-flex align-item-center p-12px bg-ghost-white-light rounded mb-3">
                    <RadioLabelImage
                      id="cat-4"
                      title="Subcategory 4"
                      name="submission"
                      icon="/assets/subcat-icon.svg"
                    />
                  </div>
                  <div className="d-flex align-item-center p-12px bg-ghost-white-light rounded mb-3">
                    <RadioLabelImage
                      id="cat-5"
                      title="Subcategory 5"
                      name="submission"
                      icon="/assets/subcat-icon.svg"
                    />
                  </div>
                  <div className="d-flex align-item-center p-12px bg-ghost-white-light rounded mb-3">
                    <RadioLabelImage
                      id="cat-6"
                      title="Subcategory 6"
                      name="submission"
                      icon="/assets/subcat-icon.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- accordion 2 ends --> */}
        <div className="d-flex align-items-center justify-content-end gap-2 mt-5">
          <button
            type="button"
            id="addLabel"
            data-bs-dismiss="modal"
            className="btn bg-black fw-medium fs-14px text-white px-4 py-12px"
          >
            Add label
          </button>

          <ButtonWhiteModalCancel text="cancel" />
        </div>
      </div>
    </Modal>
  );
}

export default AddLabelModel;
