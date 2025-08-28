/* eslint-disable prefer-template */
/* eslint-disable no-plusplus */
import React, { useState } from 'react';

function ImportPlan({ show, onClose, importPlanFile }) {
  const [file, setFile] = useState(null);
  const [fileSizeError, setFileSizeError] = useState(false);
  const [formattedData, setFormattedData] = useState([]);

  const handleClose = () => {
    setFile(null);
    setFileSizeError(false);
    setFormattedData([]);
    onClose();
  };

  const downloadSampleCsv = () => {
    const link = document.createElement('a');
    link.href = '/csv/carrier_plans_example.csv';
    link.download = 'carrier_plans_example.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const convertCSVToStructuredFormat = (csvData) => {
    const lines = csvData.split('\n').filter((line) => line.trim() !== '');
    if (lines.length === 0) return '';
    const headers = lines[0].split(',').map((header) => header.trim().replace(/"/g, ''));
    let outputString = headers.join(',') + '\n';
    for (let i = 1; i < lines.length; i++) {
      const currentLine = lines[i].split(',').map((value) => value.trim().replace(/"/g, ''));
      outputString += currentLine.join(',') + '\n';
    }
    return outputString.trim();
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.size <= 6 * 1024 * 1024) {
      setFile(selectedFile);
      setFileSizeError(false);
      const reader = new FileReader();
      reader.onload = (e) => {
        const csvData = e.target.result;
        const parsedData = convertCSVToStructuredFormat(csvData);
        setFormattedData(parsedData);
      };
      reader.readAsText(selectedFile);
    } else {
      setFile(null);
      setFileSizeError(true);
      setFormattedData([]);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const selectedFile = event.dataTransfer.files[0];

    if (selectedFile && selectedFile.size <= 6 * 1024 * 1024) {
      setFile(selectedFile);
      setFileSizeError(false);
      const reader = new FileReader();
      reader.onload = (e) => {
        const csvData = e.target.result;
        const parsedData = convertCSVToStructuredFormat(csvData);
        setFormattedData(parsedData);
      };
      reader.readAsText(selectedFile);
    } else {
      setFile(null);
      setFileSizeError(true);
      setFormattedData([]);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleImport = () => {
    if (file) {
      importPlanFile(file, formattedData);
      handleClose();
    }
  };

  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'showing' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasImport"
        aria-labelledby="offcanvasImportLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-16px text-primary fw-medium mb-0">Import Plan</p>
          </div>
          <div>
            <button type="button" className="btn-close" onClick={handleClose} />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="mt-3">
            <p className="mb-3">Import from CSV or Excel file format</p>
            {!file && (
              <div
                className="upload-logo uplod-draft gap-3 rounded mt-2 border-dotted text-center uploading-sec"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
              >
                <a href="#/" className="image-upload">
                  <label htmlFor="file-input-vendor">
                    <img src="/assets/document-upload.svg" alt="" />
                  </label>

                  <input
                    className="d-none"
                    id="file-input-vendor"
                    type="file"
                    onChange={handleFileChange}
                  />
                </a>
                <div className="d-flex flex-column gap-2">
                  <div className="text-secondary">
                    <p className="mb-0 mt-3">
                      <span className="text-mariner">Click</span>
                      <b>to Upload</b> or <b>Drag and Drop</b>
                    </p>
                    <p className="mb-0">Maximum file size less than 6 MB</p>
                    {fileSizeError && <p className="text-danger">File size exceeds 6 MB limit</p>}
                  </div>
                </div>
              </div>
            )}
            {file && (
              <div className="upload-logo uplod-draft gap-3 rounded mt-2 border-dotted text-center uploaded-sec">
                <a className="image-upload" href="#/">
                  <label htmlFor="file-input">
                    <img src="/assets/upload-shield.svg" alt="" />
                  </label>

                  <input className="d-none" id="file-input" type="file" />
                </a>
                <div className="d-flex flex-column gap-2">
                  <div className="text-secondary">
                    <p className="mb-0 mt-3">
                      <b>Plan file uploaded successfully!</b>
                    </p>
                    <p className="mb-2 mt-2">
                      Records: {file.name}, File size: {(file.size / 1024).toFixed(2)} mb
                    </p>
                    <div className="d-flex justify-content-center">
                      <a href="#/" className="d-flex align-items-center gap-2">
                        <img src="/assets/preview-icon.svg" alt="" />
                        Preview list
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-3">
              <a
                href="#/"
                className="d-flex align-items-center gap-2"
                onClick={(e) => {
                  e.preventDefault();
                  downloadSampleCsv();
                }}
              >
                <img src="/assets/download-icon-btn.svg" alt="" /> Download Template
              </a>
            </div>
          </div>

          <div className="d-flex justify-content-start align-items-center gap-3 border-0 ps-0 mt-4 pt-3">
            <button
              id="saveSetRole"
              type="button"
              className={`btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px ${
                !file && 'disabled'
              }`}
              disabled={!file}
              onClick={handleImport}
            >
              Import
            </button>
            <button
              type="button"
              className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
              onClick={handleClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default ImportPlan;
