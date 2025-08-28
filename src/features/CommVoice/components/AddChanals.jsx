import React from 'react';
import Input from '../../../common/components/forms/Input';
import TextArea from '../../../common/components/forms/TextArea';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';

function AddChanals({ show, isShow, onClose, lotName, formik, isLoading, setShow }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${isShow ? ' show' : 'hiding'} `}
        tabIndex="-1"
        id="offcanvasAddingChannel"
        aria-labelledby="offcanvasAddChannelLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <div
              // data-bs-toggle="offcanvas"
              // data-bs-target="#offcanvasAddChannel"
              className="bg-dark-gray-color left-widget"
              onClick={(e) => {
                e.preventDefault();
                setShow({
                  ...show,
                  isVisible: true,
                  type: 'show-chanalDetails',
                });
              }}
            >
              <a href="#/" className="d-flex justify-content-center">
                <img src="/assets/leftback.svg" alt="" />
              </a>
            </div>
            <div className="d-flex flex-column">
              <p className="fs-16px text-primary fw-medium mb-0">
                <b>Add Channel </b>
              </p>
              <p className="mb-0 text-secondary">{lotName || ' _'}</p>
            </div>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div>
            <Input
              label="No. of Channels"
              id="channels"
              placeholder="1500"
              type="text"
              disabled=""
              name="noOfChannels"
              value={formik?.values?.noOfChannels}
              onChange={formik.handleChange}
              style={isFormFieldValid(formik, 'noOfChannels') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'noOfChannels')}
            <Input
              label="MRC Amount"
              id="mrcChannel"
              placeholder="1000"
              type="text"
              disabled=""
              value={formik?.values?.mrcChannel}
              onChange={formik.handleChange}
              style={isFormFieldValid(formik, 'mrcChannel') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'mrcChannel')}

            <Input
              label="MRC(Inc) Amount"
              id="mrcChannelInc"
              placeholder="1000"
              type="text"
              disabled=""
              value={formik?.values?.mrcChannelInc}
              onChange={formik.handleChange}
              style={isFormFieldValid(formik, 'mrcChannelInc') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'mrcChannelInc')}

            <TextArea
              label="Description"
              placeholder="Lorem ipsum dolor sit amet ipsum dolor sit."
              rowCount="5"
              name="description"
              value={formik?.values?.description}
              onChange={formik.handleChange}
              style={isFormFieldValid(formik, 'description') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'description')}
          </div>

          <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-4">
            <button
              id="addChannel"
              type="button"
              className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
              onClick={(e) => {
                e.preventDefault();
                formik.handleSubmit();
              }}
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
      <div className={`modal-backdrop ${isShow ? 'show' : 'd-none'}`} />
    </>
  );
}

export default AddChanals;
