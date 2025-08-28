import React, { useCallback, useEffect, useRef, useState } from 'react';
import Papa from 'papaparse';

import Modal from './common/Modal';
import Input from '../../../../common/components/forms/Input';
import ModalClose from '../../../../common/components/modals/ModalClose';
import ButtonWhiteModalCancel from '../../../ChatWidget/components/ButtonWhiteModalCancel';
import PaginationWithCount from '../../../../common/components/pagination/PaginationWithCount';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import SelectboxUpdated from '../../../CommVoiceAdmin/components/modals/SelectboxUpdated';
import getNameById from './common/GetNameById';

// ContactList Sidebar Modals
export function CreateContactListModal({
  show,
  value,
  onChange,
  submitBtn,
  isSubmitted,
  onCancel,
}) {
  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium fs-16px mb-24px">Add Contact List</p>
        <ModalClose onClose={onCancel} />
      </div>
      <p className="fs-13px text-secondary mb-0">Provide a unique name for contact list</p>
      <Input
        type="text"
        label="Contact list Name"
        placeholder="New List"
        name="createContactLisName"
        value={value}
        onChange={onChange}
      />
      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
        <button
          data-bs-dismiss="modal"
          id="addCategotyButton"
          type="button"
          className="btn bg-black d-flex align-items-center text-white px-3 py-12px"
          onClick={submitBtn}
          disabled={value?.trim() === '' || isSubmitted}
        >
          {isSubmitted ? 'Saving...' : 'Save'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
      </div>
    </Modal>
  );
}
export function UpdateContactlistModal({
  show,
  value,
  onChange,
  submitBtn,
  isSubmitted,
  onCancel,
}) {
  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium fs-16px mb-24px">Rename Caller list</p>
        <ModalClose onClose={onCancel} />
      </div>
      <p className="fs-13px text-secondary mb-0">Provide a unique Caller list name</p>
      <Input
        type="text"
        label="Category name"
        placeholder="list name"
        name="updateContactListName"
        value={value}
        onChange={onChange}
      />
      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          className="btn bg-black d-flex align-items-center text-white px-3 py-12px"
          onClick={submitBtn}
          disabled={value?.trim() === '' || isSubmitted}
        >
          {isSubmitted ? 'Saving...' : 'Save'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
      </div>
    </Modal>
  );
}
export function DeleteContactListModal({ show, submitBtn, isSubmitted, onCancel }) {
  const [key, setKey] = useState('');
  const handleClear = () => {
    onCancel();
    setKey('');
  };
  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-16px text-primary fw-medium fs-16px mb-24px">Delete Contact</p>
        <ModalClose onClose={handleClear} />
      </div>
      <p className="fs-13px text-primary mb-2">
        This action will delete the Caller list Connecting music
      </p>
      <div className="p-3 bg-aqua-squeeze rounded d-flex gap-2 mt-3">
        <div>
          <img src="/assets/info-blue.svg" alt="" />
        </div>
        <div>
          <p className="mb-0 text-mariner">
            Once delete all the files in this Contact list will be deleted permanently, cant undo
            this action.
          </p>
        </div>
      </div>
      <Input
        label="To confirm this action please type “Delete”"
        id="delete"
        placeholder="Type “Delete”"
        type="text"
        name="deleteContactList"
        value={key}
        onChange={(e) => {
          setKey(e?.target?.value);
        }}
      />
      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          className="btn bg-faded-red text-white px-4 py-12px"
          onClick={() => {
            submitBtn();
            setKey('');
          }}
          disabled={key?.toLowerCase() !== 'delete' || isSubmitted}
        >
          {isSubmitted ? 'Deleting...' : 'Delete'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={handleClear} />
      </div>
    </Modal>
  );
}

// Selected Contact actions Modals
export function CopySelectedContactModal({
  show,
  options,
  onChange,
  selectedContactLength,
  activeContactList,
  currentContactListId,
  submitBtn,
  isSubmitted,
  onCancel,
}) {
  const [selected, setSelected] = useState('');
  const [currentContactListName, setCurrentContactListName] = useState('');
  const handleOnChange = (e) => {
    onChange(e);
    setSelected(getNameById(e?.id, options));
  };

  useEffect(() => {
    if (!show) setSelected('');
  }, [show]);

  useEffect(() => {
    setCurrentContactListName(getNameById(currentContactListId, options));
  }, [currentContactListId, options]);

  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium fs-16px mb-24px">Copy to List</p>
        <ModalClose onClose={onCancel} />
      </div>
      <p className="fs-13px text-secondary mb-3">
        This action will Copy the selected ({selectedContactLength || 0} contacts) to another
        contact list
      </p>
      <p>
        Current List : <span className="fw-500">{activeContactList}</span>
      </p>
      <div className="">
        <SelectboxUpdated
          label="Copy to List"
          options={options}
          onChange={handleOnChange}
          selected={selected || currentContactListName}
          initialValue="Select Contact List"
        />
      </div>

      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-2">
        <button
          data-bs-dismiss="modal"
          id="copyButton"
          type="button"
          className="btn bg-black d-flex align-items-center text-white px-3 py-12px"
          onClick={submitBtn}
          disabled={
            isSubmitted ||
            selectedContactLength === 0 ||
            (selected || currentContactListName) === activeContactList
          }
        >
          {isSubmitted ? 'Copying...' : 'Copy'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
      </div>
    </Modal>
  );
}
export function MoveSelectedContactModal({
  show,
  options,
  onChange,
  activeContactList,
  currentContactListId,
  submitBtn,
  isSubmitted,
  onCancel,
  selectedContactLength,
}) {
  const [selected, setSelected] = useState('');
  const [currentContactListName, setCurrentContactListName] = useState('');

  const handleOnChange = (e) => {
    onChange(e);
    setSelected(getNameById(e?.id, options));
  };

  useEffect(() => {
    if (!show) setSelected('');
  }, [show]);

  useEffect(() => {
    setCurrentContactListName(getNameById(currentContactListId, options));
  }, [currentContactListId, options]);
  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium fs-16px mb-24px">Move Contact</p>
        <ModalClose onClose={onCancel} />
      </div>
      <p className="fs-13px text-secondary mb-3">
        This action will move the selected ({selectedContactLength || 0} contacts) to another
        contact list
      </p>
      <p>
        Current List : <span className="fw-500">{activeContactList}</span>
      </p>
      <div className="">
        <SelectboxUpdated
          label="Move to List"
          options={options}
          onChange={handleOnChange}
          nameAttribute="name"
          selected={selected || currentContactListName}
          initialValue="Select Contact List"
        />
      </div>

      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-2">
        <button
          type="button"
          className="btn bg-black d-flex align-items-center text-white px-3 py-12px"
          onClick={submitBtn}
          disabled={isSubmitted || selectedContactLength === 0}
        >
          {isSubmitted ? 'Moving...' : 'Move'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
      </div>
    </Modal>
  );
}
export function DeleteSelectedContact({
  show,
  selectedContactLength,
  submitBtn,
  isSubmitted,
  onCancel,
}) {
  const [key, setKey] = useState('');
  const handleClear = () => {
    onCancel();
    setKey('');
  };
  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-16px text-primary fw-medium fs-16px mb-24px">Delete Contact</p>
        <ModalClose onClose={handleClear} />
      </div>
      <p className="fs-13px text-primary mb-2">
        This action will delete the {selectedContactLength} Caller list Connecting music
        {/* Connecting music */}
      </p>
      <div className="p-3 bg-aqua-squeeze rounded d-flex gap-2 mt-3">
        <div>
          <img src="/assets/info-blue.svg" alt="" />
        </div>
        <div>
          <p className="mb-0 text-mariner">
            Once delete all the files in this Contact list will be deleted permanently, cant undo
            this action.
          </p>
        </div>
      </div>
      <Input
        label="To confirm this action please type “Delete”"
        placeholder="Type “Delete”"
        type="text"
        disabled={false}
        name="deleteSelectContact"
        value={key}
        onChange={(e) => {
          setKey(e?.target?.value);
        }}
      />

      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          className="btn bg-faded-red text-white px-4 py-12px"
          onClick={() => {
            submitBtn();
            setKey('');
          }}
          disabled={key.toLowerCase() !== 'delete' || isSubmitted || selectedContactLength === 0}
        >
          {isSubmitted ? 'Deleting...' : 'Delete'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={handleClear} />
      </div>
    </Modal>
  );
}

// Header Selected Contact actions Modals
export function ImportContactsModal({ show, options, onChange, submitBtn, isSubmitted, onCancel }) {
  const syncContactListData = [
    {
      checkId: 'firstName',
      campaignField: 'First Name',
      voiceField: 'First Name',
      startsOnDate: '23/05/2023 4.30 PM',
    },
    {
      checkId: 'lastName',
      campaignField: 'Last Name',
      voiceField: 'Last Name',
      startsOnDate: '23/05/2023 4.30 PM',
    },
    {
      checkId: 'emailAddress',
      campaignField: 'Email',
      voiceField: 'Email Address',
      startsOnDate: '23/05/2023 4.30 PM',
    },
    {
      checkId: 'Role',
      campaignField: 'Job Title',
      voiceField: 'Role',
      startsOnDate: '23/05/2023 4.30 PM',
      // opacity: true,
    },
    {
      checkId: 'pinCode',
      campaignField: 'Zip Code',
      voiceField: 'Pin Code',
      startsOnDate: '23/05/2023 4.30 PM',
      // opacity: true,
    },
    {
      checkId: 'phone',
      campaignField: 'Phone',
      voiceField: 'Telephone',
      startsOnDate: '23/05/2023 4.30 PM',
    },
    {
      checkId: 'Country',
      campaignField: 'Country',
      voiceField: 'Country',
      startsOnDate: '23/05/2023 4.30 PM',
      // opacity: true,
    },
  ];

  return (
    <Modal width="650px" id="syncContact" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium fs-16px mb-2">Import Contacts</p>
        <ModalClose onClose={onCancel} />
      </div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <p className="fs-13px text-secondary mb-0">Import contacts from the comm voice module</p>
      </div>

      <div className="d-flex align-items-sm-center justify-content-sm-between bg-input-gray rounded p-3 flex-column flex-sm-row">
        <div>
          <p className="mb-0">
            Source: <span className="fw-500">Comm Voice</span>
          </p>
        </div>

        <div className="d-flex gap-2 align-items-center">
          <p className="mb-0">Import to contact list:</p>
          <select
            className="bg-transparent border-transparent p-0 m-0 h-auto fw-500"
            aria-label="Default select example"
            name="importContactlistId"
            onChange={onChange}
          >
            {options.length > 0 ? (
              options?.map((country) => (
                <option key={country.id} value={country.id}>
                  {country.attributes.name}
                </option>
              ))
            ) : (
              <option value="">No options available</option>
            )}
          </select>
        </div>
      </div>

      <div id="loader">
        <img src="/assets/preloader.gif" alt="" />
        <p className="mb-1">Listing fields...</p>
      </div>

      {isSubmitted && (
        <div id="loader" style={{ display: 'block' }}>
          <img src="/assets/preloader.gif" alt="" />
          <p className="mb-1">Listing fields...</p>
        </div>
      )}
      {!isSubmitted && (
        <div id="syncContactList" style={{ display: 'block' }}>
          <div className="d-none d-sm-block">
            <div className="row mt-3 ">
              <div className="col-lg-5 col-sm-5">
                <h6>Comm Voice Fields</h6>
              </div>
              <div className="col-lg-3 col-sm-2" />
              <div className="col-lg-4 col-sm-5 col-sm-5">
                <h6>Campaign Fields</h6>
              </div>
            </div>
          </div>

          {syncContactListData?.map((syncItem, index) => (
            <div key={index} className={syncItem?.opacity ? 'opacity-50' : ''}>
              <SyncContactList
                checkId={syncItem?.checkId}
                campaignField={syncItem?.campaignField}
                voiceField={syncItem?.voiceField}
                startsOnDate={syncItem?.startsOnDate}
              />
            </div>
          ))}
          <PaginationWithCount />
          <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
            <button
              id="syncBtn"
              type="button"
              className="btn bg-black d-flex align-items-center text-white px-3 py-12px"
              onClick={submitBtn}
              disabled={isSubmitted}
            >
              {isSubmitted ? 'Start Importing...' : 'Start Import'}
            </button>
            <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
          </div>
        </div>
      )}
    </Modal>
  );
}
export function SyncContactList({ checkId, voiceField, campaignField }) {
  return (
    <div className="shadow-6 rounded p-3 mt-2">
      <div className="row align-items-sm-center">
        <div className="col-lg-5 col-sm-5">
          <div className="d-flex">
            <div className="check-box">
              <input className="caller-checkbox" type="checkbox" id={checkId} />
              <label htmlFor={checkId} />
            </div>

            <div className="dropdown w-100">
              <a
                className="callbacklist-toggle text-primary"
                data-bs-auto-close="outside"
                href="#/"
                role="button"
                id="dropdownMenuLink"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <div className="d-flex gap-5 justify-content-between align-items-center">
                  <p className="mb-0">{voiceField}</p>

                  <img src="/assets/CaretDown.svg" alt="" />
                </div>
              </a>

              <ul className="dropdown-menu dropdown-menu-group p-1">
                <div className="py-2 px-2">
                  <SearchWithBorder placeholderText="Search fields" />
                </div>
                <li>
                  <a
                    href="#/"
                    className="dropdown-item py-3 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    Company
                  </a>
                </li>
                <li>
                  <a
                    href="#/"
                    className="dropdown-item py-3 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    Role
                  </a>
                </li>

                <li>
                  <a
                    href="#/"
                    className="dropdown-item py-3 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    Business Email
                  </a>
                </li>

                <li>
                  <a
                    href="#/"
                    className="dropdown-item py-3 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    Reporting To
                  </a>
                </li>

                <li>
                  <a
                    href="#/"
                    className="dropdown-item py-3 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    PAN
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-2 text-center">
          <div className="d-flex justify-content-sm-center">
            <img src="/assets/line-gray.svg" className="d-none d-sm-block" alt="" />
            <img src="/assets/line-vertical.svg" className="d-block d-sm-none mt-3 mb-3" alt="" />
          </div>
        </div>

        <div className="col-lg-4 col-sm-5 col-sm-5">
          <p className="mb-0">{campaignField}</p>
        </div>
      </div>
    </div>
  );
}
export function ProgressContainerModal({ show }) {
  return (
    <div
      className={`bg-dark-blue-black rounded p-3 storage-box sync-progress text-white progress-bar-container ${
        show ? '' : 'd-none'
      }`}
      style={{ display: 'block' }}
    >
      <div className="">
        <div className="d-flex justify-content-between">
          <p className="mb-1 fs12px">Contacts Sync in progress...</p>
          <p className="mb-1 fs12px">45%</p>
        </div>
        <div className="card-progress d-flex rounded-2 overflow-hidden">
          <div
            className="card-progress-bar bg-thin-yellow-color rounded-2"
            id="progress"
            role="progressbar"
            style={{ width: '50%' }}
            aria-valuenow="50"
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
      </div>
    </div>
  );
}
export function UploadCsvModal({
  show,
  options,
  onChange,
  submitBtn,
  isSubmitted,
  isError,
  errorMessage,
  onCancel,
  uploadCsvFileLength,
  uploadFileOnChange,
  uploadFileOnCancel,
  isUploadFileError,
  isUploadFileErrorMessage,
}) {
  const [isUploadFailed, setIsUploadFailed] = useState(false);
  const [uploadCsvFileSize, setUploadCsvFileSize] = useState('');
  const [uploadCsvFileName, setUploadCsvFileName] = useState('');
  const [selected, setSelected] = useState('');

  const fileInputRef = useRef(null);
  const MAX_FILE_SIZE = 40 * 1024 * 1024;

  const fileUploadHandler = () => {
    fileInputRef?.current.click();
  };

  const onInputChange = useCallback((e) => {
    const files = e?.target?.files || (e?.dataTransfer && e?.dataTransfer.files);
    if (!files || files?.length === 0) {
      return;
    }
    const file = files[0];
    const fileSizeInBytes = file?.size;
    const fileSizeInMB = fileSizeInBytes / (1024 * 1024);
    if (fileSizeInMB > MAX_FILE_SIZE) {
      alert('File size exceeds the allowed limit of 40 MB');
      return;
    }
    const formattedFileSize = `${(fileSizeInMB * 1024).toFixed(1)} MB`;
    setUploadCsvFileSize(formattedFileSize);
    const fileName = file?.name;
    setUploadCsvFileName(fileName);

    Papa.parse(file, {
      complete: (result) => {
        const uniqueRows = new Set();
        result.data.forEach((row) => {
          const csvRow = row?.map((field) => `"${field}"`).join(',');
          if (csvRow !== '""') {
            uniqueRows.add(csvRow);
          }
        });

        const uniqueRowsArray = Array.from(uniqueRows);
        const uniqueCsvString = uniqueRowsArray.join('\n');
        uploadFileOnChange(uniqueCsvString);
        setIsUploadFailed(true);
      },
      error: () => {
        setIsUploadFailed(false);
      },
    });
  }, []);

  const handleOnChange = (e) => {
    onChange(e);
    setSelected(getNameById(e?.id, options));
  };

  useEffect(() => {
    if (!show) setSelected('');
  }, [show]);

  return (
    <Modal width="700px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium fs-16px mb-24px">Upload CSV</p>
        <ModalClose onClose={onCancel} />
      </div>
      <p className="fs-13px text-secondary mb-0">
        Upload CSV file in the provided format and avoid error while uploading.
      </p>
      <label className="fw-500 mt-3">Upload file</label>
      {uploadCsvFileLength === 0 && (
        <>
          <div
            className="upload-logo uplod-draft gap-3 rounded mt-2 border-dotted text-center bg-aqua-squeeze cursor-pointer"
            style={
              isUploadFileError
                ? { border: '1px dashed red', height: '100px', borderRadius: '10px' }
                : { border: '1px dashed #6174A4', height: '100px', borderRadius: '10px' }
            }
          >
            <div
              className="d-flex justify-content-center align-items-center gap-2 "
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
              <input
                className="d-none"
                id="file-input-vendor"
                type="file"
                name="uploadCsvFile"
                onChange={onInputChange}
                ref={fileInputRef}
                accept=".csv"
              />
              <a
                href="#/"
                className="image-upload"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <label htmlFor="file-input-vendor">
                  <img src="/assets/upload-new-icon.svg" alt="" />
                </label>
              </a>
              <div className="d-flex flex-column gap-2 ">
                <div className="text-secondary">
                  <p className="mb-0">
                    <label htmlFor="file-input-vendor">
                      <a
                        href="#/"
                        className="image-upload cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          fileUploadHandler();
                        }}
                      >
                        <span className="text-blue-active">Click</span>
                      </a>
                    </label>
                    <b>to Upload</b> or <b>Drag and Drop</b>
                  </p>
                  <p className="mb-0">Maximum file size less tha 40 MB</p>
                </div>
              </div>
            </div>
          </div>
          {isUploadFileErrorMessage}
        </>
      )}
      {uploadCsvFileLength !== 0 && (
        <div className="upload-logo uplod-draft gap-3 rounded mt-2 border-dotted text-center bg-aqua-squeeze cursor-pointer d-flex align-items-center ">
          <div className="d-flex justify-content-center align-items-center gap-2 ">
            <div
              className="w-5 h-5 rounded-circle d-flex alignitems-center justify-content-center bg-black position-absolute cursor-pointer cancel_close_delete_icon_outer"
              style={{ right: '50px', width: '31px', height: '31px' }}
            >
              <img
                className=" cancel_close_delete_icon"
                src="/campaign/cancel_close_delete_icon.svg"
                alt=""
                style={{ width: '16px', marginLeft: '-1px' }}
                onClick={uploadFileOnCancel}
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
                    <strong>{uploadCsvFileName}</strong>{' '}
                    <span className="text-secondary">| {uploadCsvFileSize}</span>
                  </p>
                  {isUploadFailed && (
                    <p className="m-0" style={{ color: '#0FA779' }}>
                      <img alt="" src="/campaign/CheckCircle.svg" /> Uploaded successfully!
                    </p>
                  )}
                  {isUploadFailed === false && (
                    <p className="m-0">
                      <span style={{ color: '#D21E1E' }}>Upload failed.</span> Please try again
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <a
        href="#/"
        className="mt-2"
        onClick={(e) => {
          e.preventDefault();
        }}
      >
        CSV Template
      </a>
      <div className="col-lg-8">
        <SelectboxUpdated
          label="Contact list"
          id="Time"
          options={options}
          isError={isError}
          onChange={handleOnChange}
          name="uploadContactListId"
          selected={selected}
        />
        {errorMessage}
      </div>
      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          className="btn bg-black d-flex align-items-center text-white px-3 py-12px"
          onClick={submitBtn}
          disabled={isSubmitted}
        >
          {isSubmitted ? 'Uploading...' : 'Upload'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
      </div>
    </Modal>
  );
}

// Contact item actions Modals
export function CopyContactModal({
  show,
  name,
  options,
  activeContactList,
  currentContactListId,
  onChange,
  submitBtn,
  isSubmitted,
  onCancel,
}) {
  const [selected, setSelected] = useState('');
  const [currentContactListName, setCurrentContactListName] = useState('');

  const handleOnChange = (e) => {
    // const data = {
    //   type: 'telephony_contacts',
    //   attributes: {
    //     contact_ids: e,
    //     // contact_list_id: 56,
    //   },
    // };
    onChange(e);
    setSelected(getNameById(e?.id, options));
  };

  useEffect(() => {
    if (!show) setSelected('');
  }, [show]);

  useEffect(() => {
    setCurrentContactListName(getNameById(currentContactListId, options));
  }, [currentContactListId, options]);
  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium fs-16px mb-24px">Copy to List</p>
        <ModalClose onClose={onCancel} />
      </div>
      <p className="fs-13px text-secondary mb-3">
        This action will Copy the selected contact <span className="fw-medium">“{name}”</span> to
        another contact list
      </p>
      <p>
        Current List : <span className="fw-500">{activeContactList || 'Default list'}</span>
      </p>
      <div className="">
        <SelectboxUpdated
          label="Copy to List"
          options={options}
          onChange={handleOnChange}
          selected={selected || currentContactListName}
          initialValue="Select Contact List"
        />
        {/* <MultiselectReact options={options} onchange={handleOnChange} /> */}
      </div>

      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-2">
        <button
          id="copyButton"
          type="button"
          className="btn bg-black d-flex align-items-center text-white px-3 py-12px"
          onClick={submitBtn}
          disabled={isSubmitted}
        >
          {isSubmitted ? ' Copying...' : ' Copy'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
      </div>
    </Modal>
  );
}
export function MoveContactModal({
  show,
  name,
  options,
  currentContactListId,
  activeContactList,
  onChange,
  submitBtn,
  isSubmitted,
  onCancel,
}) {
  const [currentContactListName, setCurrentContactListName] = useState('');
  const [selected, setSelected] = useState('');

  const handleOnChange = (e) => {
    onChange(e);
    setSelected(getNameById(e?.id, options));
  };

  useEffect(() => {
    if (!show) setSelected('');
  }, [show]);

  useEffect(() => {
    setCurrentContactListName(getNameById(currentContactListId, options));
  }, [currentContactListId, options]);
  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium fs-16px mb-24px">Move Contact</p>
        <ModalClose onClose={onCancel} />
      </div>
      <p className="fs-13px text-secondary mb-3">
        This action will Move the selected contact{' '}
        <span className="fw-medium">“{name || 'Default list'}”</span> to another contact list
      </p>
      <p>
        Current List : <span className="fw-500">{activeContactList || 'Default list'}</span>
      </p>
      <div className="">
        <SelectboxUpdated
          label="Move to List"
          options={options}
          onChange={handleOnChange}
          selected={selected || currentContactListName}
          initialValue="Select Contact List"
        />
      </div>
      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-2">
        <button
          id="moveButton"
          type="button"
          className="btn bg-black d-flex align-items-center text-white px-3 py-12px"
          disabled={isSubmitted}
          onClick={submitBtn}
        >
          {isSubmitted ? ' Moving...' : ' Move'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
      </div>
    </Modal>
  );
}
export function DeleteContactModal({ show, name, currentList, submitBtn, isSubmitted, onCancel }) {
  return (
    <Modal width="450px" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-16px text-primary fw-medium fs-16px mb-24px">Delete Contact</p>
        <ModalClose onClose={onCancel} />
      </div>
      <p className="fs-13px text-primary mb-2">
        This action will <span className="text-primary fw-medium">Delete</span> the contact
        <span className="fw-medium"> {name}</span> from the contact list{' '}
        <span className="fw-medium">{currentList}</span>
      </p>

      <div className="p-3 bg-aqua-squeeze rounded d-flex gap-2 mt-3">
        <div>
          <img src="/assets/info-blue.svg" alt="" />
        </div>
        <div>
          <p className="mb-0 text-mariner">
            Once delete the contact, It will be deleted from the added campaigns also.
          </p>
        </div>
      </div>

      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          id="deleteButton"
          className="btn bg-faded-red text-white px-4 py-12px"
          disabled={isSubmitted}
          onClick={submitBtn}
        >
          {isSubmitted ? 'Deleting...' : 'Delete'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={onCancel} />
      </div>
    </Modal>
  );
}
