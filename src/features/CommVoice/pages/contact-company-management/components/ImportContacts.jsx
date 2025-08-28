import React, { useState } from 'react';
import MomentaryFileUpload from '../../../../../common/api-collection/Common/MomentaryFileUpload';

const MAX_FILE_SIZE = 4 * 1024 * 1024;

function ImportContacts({ isVisible, onClose, handleImportContacts, companiesData }) {
  const [percentage, setPercentage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [fileBlob, setFileBlob] = useState(null);
  const [errorUpload, setErrorUpload] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState('');

  const handleClose = () => {
    setFileBlob(null);
    setErrorUpload(false);
    setIsLoading(false);
    setPercentage(0);
    setSelectedCompany('');
    onClose();
  };

  const handleFileChange = async (e) => {
    const files = e.target.files || e.dataTransfer.files;
    if (files.length === 0) return;
    const file = files[0];
    if (file.size > MAX_FILE_SIZE) {
      alert('File size exceeds the allowed limit of 4 MB');
      e.target.value = null;
      return;
    }
    setIsLoading(true);
    setErrorUpload(false);
    try {
      const formData = new FormData();
      formData.append('upload_file', file);
      const response = await MomentaryFileUpload(formData, (progress) => {
        setPercentage(progress);
      });
      setFileBlob({
        file,
        storageName: response?.data?.data?.attributes?.storage_name,
      });
      setIsLoading(false);
      setPercentage(0);
    } catch (error) {
      setIsLoading(false);
      setErrorUpload(true);
      setPercentage(0);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleFileChange(e);
  };

  const handleImport = () => {
    if (handleImportContacts && fileBlob) {
      handleImportContacts(fileBlob.storageName, selectedCompany);
    }
    handleClose();
  };

  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${isVisible ? 'show' : ''}`}
        tabIndex="-1"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-0px">
          <h5 className="offcanvas-title fs-16px fw-medium" id="offcanvasContactLabel">
            Import Contacts
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
            onClick={handleClose}
          />
        </div>
        <div className="offcanvas-body p-23px">
          <p className="mb-0 fs-13px text-primary">
            Import contacts from CSV file. You can download the CSV template.
          </p>

          {/* File upload section */}
          {!fileBlob && !isLoading && (
            <div className="form-group mt-3">
              <label className="pb-1">Upload CSV file</label>
              <div
                role="button"
                id="uploadContactsCSV"
                className="drop-zone rounded file-upload p-5 d-flex flex-column justify-content-center align-items-center rounded gap-2"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div>
                  <img className="mx-3" src="/assets/file-upload.svg" alt="" />
                </div>
                <p className="text-primary mb-0 mt-3">
                  <label htmlFor="contactUpload" className="text-blue-active fw-bolder mb-0">
                    Click
                  </label>
                  <span className="fw-medium"> to upload</span> or{' '}
                  <span className="fw-medium">drag and drop</span>
                </p>
                <p className="text-secondary mb-0">Maximum file size less than 4 MB</p>
                <input
                  id="contactUpload"
                  type="file"
                  name="myFile"
                  accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                  className="drop-zone-input d-none"
                  onChange={handleFileChange}
                />
              </div>
            </div>
          )}
          {/* Loading state */}
          {isLoading && (
            <div className="rounded file-upload p-5 mt-3 bg-ash-white rounded gap-2 w-100">
              <div>
                <div className="d-flex align-items-center justify-content-between">
                  <div>Importing contacts...</div>
                  <div className="text-primary fw-medium">{percentage}%</div>
                </div>
                <div className="card-progress d-flex rounded-2 overflow-hidden w-100 h-1 mt-2 bg-white">
                  <div
                    className="card-progress-bar bg-blue-active rounded-2"
                    role="progressbar"
                    style={{ width: `${percentage}%` }}
                    aria-valuenow={percentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Success state */}
          {fileBlob && !isLoading && (
            <div className="p-4 card-upload bg-ash-white flex-row file-upload w-100 mt-3">
              <div className="d-flex gap-3 bg-white py-3 px-4 rounded">
                <div className="h-7 w-7 d-inline-flex align-items-center justify-content-center text-center text-uppercase bg-ash-white rounded-circle position-relative fs-3">
                  <img src="/assets/blue-tick.svg" alt="" />
                </div>
                <div className="d-flex flex-column gap-2">
                  <div className="fw-medium text-eucalyptus">File uploaded successfully!</div>
                  <div className="dark-secondary">File: {fileBlob.file.name}</div>
                  <div
                    className="rounded w-20 border-blue-active p-2 text-center mt-2"
                    role="button"
                  >
                    <a href="/#" onClick={(e) => e.preventDefault()}>
                      <img className="pe-2" src="/assets/csv-preview.svg" alt="" /> Preview CSV
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error state */}
          {errorUpload && (
            <div className="p-4 card-upload bg-ash-white flex-row file-upload w-100 mt-3">
              <div className="d-flex gap-3 bg-white py-3 px-4 rounded">
                <div>
                  <div className="h-7 w-7 d-inline-flex align-items-center justify-content-center text-center text-uppercase bg-naples-yellow rounded-circle position-relative fs-3">
                    <img src="/assets/warning.svg" alt="" />
                  </div>
                </div>
                <div className="d-flex flex-column gap-2">
                  <div className="fw-medium text-eucalyptus">Upload failed!</div>
                  <div className="dark-secondary">
                    Upload process failed due to an error.{' '}
                    <button
                      type="button"
                      className="btn p-0 text-blue-active fw-bolder"
                      onClick={() => {
                        setErrorUpload(false);
                        setFileBlob(null);
                      }}
                    >
                      Please try again
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="mb-3 mt-3">
            <a className="fw-medium" href="/#">
              <img className="pe-1" src="/assets/import-icon.svg" alt="" />
              Download CSV template
            </a>
          </div>
          <p className="text-primary">
            Please make sure your CSV file has unique headers. Other wise it may fail to import
          </p>

          <div className="form-group form-custom-group">
            <label className="text-primary mb-1" htmlFor="company">
              Company (optional)
            </label>
            <select
              className="form-control form-select bg-white"
              id="company"
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
            >
              <option value="">Select Company</option>
              {companiesData?.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.attributes.name}
                </option>
              ))}
            </select>
          </div>
          <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-5">
            <button
              id="importCSVButton"
              type="button"
              className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
              onClick={handleImport}
              disabled={!fileBlob || isLoading}
            >
              {isLoading ? 'Importing...' : 'Import Contacts'}
            </button>
            <button
              type="button"
              className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
              onClick={handleClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
      {isVisible && <div className="modal-backdrop fade show" />}
    </>
  );
}

export default ImportContacts;
