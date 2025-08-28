import React from 'react';
import TextArea from '../../../common/components/forms/TextArea';
import Input from '../../ChatWidget/components/InputLabel';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';

function AddMrcEntry({ show, onClose, handleSubmit, formik, dataSubmitting }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end   ${show ? 'show' : ''}`}
        tabIndex="-1"
        id="addEntry"
        aria-labelledby="addEntryLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div className="d-flex flex-column">
            <p className="fs-16px text-primary fw-medium mb-0">Add MRC Entry</p>
            <span className="text-secondary fs-13px"> Lot_bth_Bnglore0</span>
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
          <div className="mt-1">
            <Input
              label="MRC Amount"
              id="mrc"
              placeholder="MRC Amount"
              class1="mt-0"
              type="text"
              disabled={false}
              name="mrc"
              value={formik?.values?.mrc || ''}
              onChange={(e) => {
                formik.setFieldValue('mrc', e.target.value);
              }}
              style={isFormFieldValid(formik, 'mrc') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'mrc')}
          </div>
          <div className="mt-3">
            <Input
              label="MRC(Inc) Amount"
              id="mrc"
              placeholder="MRC(Inc) Amount"
              class1="mt-0"
              type="text"
              disabled={false}
              name="mrcIncAmount"
              value={formik?.values?.mrcIncAmount || ''}
              onChange={(e) => {
                formik.setFieldValue('mrcIncAmount', e.target.value);
              }}
              style={isFormFieldValid(formik, 'mrcIncAmount') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'mrcIncAmount')}
          </div>
          <div className="mt-3">
            <Input
              label="No. of Channels"
              id="channel"
              placeholder="channels"
              class1="mt-0"
              type="text"
              disabled={false}
              name="channelCount"
              value={formik?.values?.channelCount || ''}
              onChange={(e) => {
                formik.setFieldValue('channelCount', e.target.value);
              }}
              style={isFormFieldValid(formik, 'channelCount') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'channelCount')}
          </div>
          <div className="mt-3">
            <TextArea
              label="Description"
              placeholder="Enter Description"
              rowCount="5"
              name="description"
              value={formik?.values?.description || ''}
              onChange={(e) => {
                formik.setFieldValue('description', e.target.value);
              }}
              style={isFormFieldValid(formik, 'description') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'description')}
          </div>

          <div className="d-flex justify-content-start align-items-center gap-3 border-0 ps-0 mt-4">
            <button
              id="mrcButton"
              type="button"
              className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
              onClick={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              disabled={dataSubmitting}
            >
              {dataSubmitting ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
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
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default AddMrcEntry;
