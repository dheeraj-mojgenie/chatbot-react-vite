import React, { useCallback, useRef } from 'react';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';
import SelectBoxWithSearch from '../common/SelectBoxWithSearch';
import CsvToArrayData from '../common/CsvToArrayData';

function Recipients({
  formik,
  handleClick,
  handleBack,
  onCancel,
  campainContactList,
  setToastAction,
}) {
  const {
    recipientsUploadFile,
    recipientsContentType,
    recipientsFileSize,
    recipientsFileName,
    recipientsContactList,
    uploadCsvListName,
  } = formik.values;

  const fileInputRef = useRef(null);
  const MAX_FILE_SIZE = 6 * 1024 * 1024;

  const fileUploadHandler = () => {
    fileInputRef?.current.click();
  };

  const onInputChange = useCallback(
    (e) => {
      const files = e?.target?.files || (e?.dataTransfer && e?.dataTransfer.files);
      if (!files || files?.length === 0) {
        return;
      }
      const file = files[0];
      const fileSizeInBytes = file?.size;
      const fileSizeInMB = fileSizeInBytes / (1024 * 1024);
      if (fileSizeInMB > MAX_FILE_SIZE) {
        alert('File size exceeds the allowed limit of 6 MB');
        return;
      }
      const formattedFileSize = `${(fileSizeInMB * 1024).toFixed(1)} MB`;
      formik.setFieldValue('recipientsFileSize', formattedFileSize);

      let fileName = file?.name;
      formik.setFieldValue('recipientsFileName', fileName);

      const lastDotIndex = fileName.lastIndexOf('.');
      if (lastDotIndex !== -1) {
        fileName = fileName.substring(0, lastDotIndex);
        formik.setFieldValue('uploadCsvListName', fileName);
      }

      CsvToArrayData(file)
        ?.then((data) => {
          if (data.length === 0) {
            setToastAction({
              isVisible: true,
              message: 'No valid contacts found in CSV file',
              type: 'error',
            });
          }
          formik.setFieldValue('recipientsUploadFile', data);
        })
        ?.catch(() => {
          setToastAction({
            isVisible: true,
            message: 'Error processing CSV file',
            type: 'error',
          });
          formik.setFieldValue('recipientsUploadFile', []);
        });
    },

    [formik]
  );

  const onInputClear = () => {
    formik.setFieldValue('recipientsUploadFile', []);
  };

  const uploadStyle = {
    border: '1px dashed #6174A4',
    height: '100px',
    borderRadius: '10px',
  };

  const uploadErrorStyle = {
    border: '1px dashed red',
    height: '100px',
    borderRadius: '10px',
  };

  return (
    <div>
      <h4 className="fs-14px fw-500">Compose Campaign</h4>
      <p className="fs-13px">Configure campaign content message</p>
      <div className="bg-seashell rounded p-4">
        <h4 className="fs-13px fw-normal">Campaign Content</h4>
        <div>
          <form action="">
            <ul className="d-flex m-0 p-0 gap-5 my-3">
              <li
                className="d-flex align-items-center gap-2"
                onClick={() => formik.setFieldValue('recipientsContentType', 'contact')}
              >
                <div className="">
                  <input
                    id="text-radio"
                    className="gs-radio"
                    name="compose-radio"
                    type="radio"
                    defaultChecked={recipientsContentType === 'contact'}
                  />
                  <label
                    htmlFor="text-radio"
                    className="radio-tick-label text-primary fs-13px fw-400"
                  >
                    Contact list
                  </label>
                </div>
              </li>
              <li
                className="d-flex align-items-center gap-2"
                onClick={() => formik.setFieldValue('recipientsContentType', 'upload')}
              >
                <div className="">
                  <input
                    id="text-radio2"
                    className="gs-radio"
                    name="compose-radio"
                    type="radio"
                    defaultChecked={recipientsContentType === 'upload'}
                  />
                  <label
                    htmlFor="text-radio2"
                    className="radio-tick-label text-primary fs-13px fw-400"
                  >
                    Upload CSV
                  </label>
                </div>
              </li>
            </ul>
          </form>
        </div>
        <div>
          {recipientsContentType === 'upload' && recipientsUploadFile.length === 0 && (
            <div>
              <input
                type="file"
                id="input-upload"
                className="d-none"
                onChange={onInputChange}
                ref={fileInputRef}
                accept=".csv"
              />
              <div
                className="upload-wrapper"
                style={{ maxWidth: '700px', width: '100%' }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onInputChange(e);
                }}
              >
                <div
                  className="p-4 bg-white d-flex align-items-center justify-content-center"
                  style={
                    isFormFieldValid(formik, 'recipientsUploadFile')
                      ? uploadErrorStyle
                      : uploadStyle
                  }
                >
                  <div className="d-flex align-items-center gap-2">
                    <div>
                      <img src="/campaign/upload.svg" alt="" />
                    </div>
                    <div>
                      <p className="m-0">
                        <a href="#/" onClick={fileUploadHandler}>
                          Click
                        </a>{' '}
                        to Upload or Drag and Drop file here
                      </p>
                      <p className="m-0">Max. file size less than 6 MB. Format csv</p>
                    </div>
                  </div>
                </div>
                {getFormErrorMessage(formik, 'recipientsUploadFile')}
              </div>
            </div>
          )}

          {recipientsContentType === 'upload' && recipientsUploadFile?.length !== 0 && (
            <div className="upload-wrapper" style={{ maxWidth: '700px', width: '100%' }}>
              <div
                className="p-4 bg-white d-flex align-items-center position-relative"
                style={uploadStyle}
              >
                <div
                  className="w-5 h-5 rounded-circle d-flex alignitems-center justify-content-center bg-black position-absolute cursor-pointer cancel_close_delete_icon_outer"
                  style={{ right: '16px', width: '31px', height: '31px' }}
                >
                  <img
                    className=" cancel_close_delete_icon"
                    src="/campaign/cancel_close_delete_icon.svg"
                    alt=""
                    style={{ width: '16px', marginLeft: '-1px' }}
                    onClick={onInputClear}
                  />
                </div>
                <div
                  className="d-flex align-items-center gap-3 justify-content-between w-100 flex-wrap"
                  style={{ paddingRight: '63px' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div>
                      <img src="/campaign/FileCsv.svg" alt="" />
                    </div>
                    <div>
                      <p className="m-0">
                        <strong>{recipientsFileName}</strong>{' '}
                        <span className="text-secondary">| {recipientsFileSize}</span>
                      </p>
                      {recipientsUploadFile?.length !== 0 && (
                        <p className="m-0" style={{ color: '#0FA779' }}>
                          <img alt="" src="/campaign/CheckCircle.svg" /> Uploaded successfully!
                        </p>
                      )}
                      {recipientsUploadFile?.length === 0 && (
                        <p className="m-0">
                          <span style={{ color: '#D21E1E' }}>Upload failed.</span> Please try again
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="d-flex align-items-center gap-2 dropdown">
                    <p
                      className="m-0 color-blue-active cursor-pointer"
                      type="button"
                      id="dropdownMenuButton1"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img src="/campaign/FloppyDisk.svg" alt="" />
                      <span>Save as contacts list</span>
                    </p>
                    <ul
                      className="dropdown-menu"
                      aria-labelledby="dropdownMenuButton1"
                      style={{ width: '240px' }}
                    >
                      <li className="p-3">
                        <div>
                          <p className="fs-13px mt-0">Contact list name</p>
                          <input
                            type="text"
                            className="form-control bg-white mb-3"
                            name="uploadCsvListName"
                            onChange={formik.handleChange}
                            value={uploadCsvListName}
                          />
                          <div className="d-flex align-items-center gap-2">
                            <button
                              type="button"
                              className="btn bg-black fw-medium fs-14px text-white px-3 py-2 "
                              style={{ width: '70px' }}
                            >
                              Add
                            </button>
                            <button
                              type="button"
                              className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-2 ms-2"
                              style={{ width: '70px' }}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {recipientsContentType === 'contact' && (
            <div className="upload-wrapper" style={{ maxWidth: '700px', width: '100%' }}>
              <SelectBoxWithSearch
                options={campainContactList}
                nameAttribute="name"
                isSearch
                limit={5}
                bulkSelectionType="contact_list"
                searchTerm={() => {}}
                placeholderText="Select contact list"
                isBulkSelection
                bulkSelected={recipientsContactList}
                bulkOnChange={(item) => {
                  formik.setFieldValue('recipientsContactList', item);
                }}
                errorBorderColor={isFormFieldValid(formik, 'recipientsContactList')}
                errorMessage={getFormErrorMessage(formik, 'recipientsContactList')}
              />
              <div className="d-flex align-items-center justify-content-between mt-3 flex-wrap gap-3">
                <p className="fs-13px m-0 text-secondary">
                  You can select maximum 5 contact lists.
                </p>
                <p className="fs-13px m-0 text-secondary">
                  <b>{recipientsContactList.length}</b> Total contacts added
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="d-flex align-items-center gap-2 mt-4">
        <button
          type="button"
          className="btn bg-black fw-medium fs-14px text-white px-3 py-12px "
          onClick={handleClick}
          disabled={
            recipientsContentType === 'contact'
              ? recipientsContactList.length === 0
              : recipientsUploadFile.length === 0
          }
        >
          Preview & Post
        </button>
        <button
          type="button"
          className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
          onClick={handleBack}
        >
          Back
        </button>

        <button
          className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Recipients;
