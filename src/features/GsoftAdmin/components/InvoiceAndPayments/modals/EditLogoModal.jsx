/* eslint-disable consistent-return */
import React, { useState, useEffect, useRef } from 'react';
import MomentaryFileUpload from '../../../../../common/api-collection/Common/MomentaryFileUpload';

function EditLogoModal({ show, onClose, formik, clearData, setToastAction }) {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [width, setWidth] = useState(50);
  const [isError, setIsError] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const dropAreaRef = useRef(null);

  const handleFileChange = (files) => {
    if (files && files.length > 0) {
      const file = files[0];
      if (!file.type.startsWith('image/')) {
        setToastAction?.({
          isVisible: true,
          type: 'failed',
          message: 'Please select a valid image file.',
        });
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setToastAction?.({
          isVisible: true,
          type: 'failed',
          message: 'File size should be less than 5MB.',
        });
        return;
      }
      setUploadedFile(file);
      setIsUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      MomentaryFileUpload(formData)
        .then((response) => {
          const serverUrl = response?.data?.data?.attributes?.storage_name;
          formik.setFieldValue('logo_url', serverUrl);
        })
        .catch((error) => {
          if (error.response?.status === 413) {
            setToastAction?.({
              isVisible: true,
              type: 'failed',
              message: 'File size too large. Please choose a smaller file.',
            });
          } else {
            setToastAction?.({
              isVisible: true,
              type: 'failed',
              message: 'Upload failed. Please try again.',
            });
          }
          setUploadedFile(null);
          formik.setFieldValue('logo_preview', null);
        })
        .finally(() => {
          setIsUploading(false);
        });
      const reader = new FileReader();
      reader.onloadend = () => {
        formik.setFieldValue('logo_preview', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearAll = () => {
    setUploadedFile(null);
    formik.setFieldValue('logo_preview', null);
    formik.setFieldValue('logo_url', null);
    setWidth(50);
    setIsError(false);
    onClose();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClearLogo = () => {
    setUploadedFile(null);
    formik.setFieldValue('logo_preview', null);
    formik.setFieldValue('logo_url', null);
    setWidth(50);
    setIsError(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  useEffect(() => {
    const dropArea = dropAreaRef.current;
    if (!dropArea) return;
    const preventDefaults = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const highlight = () => {
      dropArea.classList.add('hover');
    };
    const unhighlight = () => {
      dropArea.classList.remove('hover');
    };
    const handleDrop = (e) => {
      preventDefaults(e);
      unhighlight();
      const { files } = e.dataTransfer;
      handleFileChange(files);
    };
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach((eventName) => {
      dropArea.addEventListener(eventName, preventDefaults, false);
    });
    ['dragenter', 'dragover'].forEach((eventName) => {
      dropArea.addEventListener(eventName, highlight, false);
    });
    ['dragleave', 'drop'].forEach((eventName) => {
      dropArea.addEventListener(eventName, unhighlight, false);
    });
    dropArea.addEventListener('drop', handleDrop, false);
    return () => {
      ['dragenter', 'dragover', 'dragleave', 'drop'].forEach((eventName) => {
        dropArea.removeEventListener(eventName, preventDefaults);
      });
      ['dragenter', 'dragover'].forEach((eventName) => {
        dropArea.removeEventListener(eventName, highlight);
      });
      ['dragleave', 'drop'].forEach((eventName) => {
        dropArea.removeEventListener(eventName, unhighlight);
      });
      dropArea.removeEventListener('drop', handleDrop);
    };
  }, []);

  const handleWidthChange = (e) => {
    setWidth(parseInt(e.target.value, 10));
  };

  const handleUpdate = () => {
    if (formik?.values?.logo_url) {
      formik.handleSubmit();
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    if (clearData) {
      handleClearAll();
    }
  }, [clearData]);

  return (
    <>
      <div
        className={`modal fade ${show ? 'show' : 'hidden'}`}
        style={{ display: show ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '462px', width: '100%' }}>
          <div className="modal-content border-0 shadow-1">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="fs-16px fw-bolder m-0">Edit Logo</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={handleClearAll} />
                </div>
              </div>

              <div>
                <div
                  ref={dropAreaRef}
                  className={`flex-column align-items-center justify-content-center mt-3 rounded-2 logo-upload-div-modal ${
                    !uploadedFile ? 'd-flex' : 'd-none'
                  }`}
                  style={{
                    backgroundColor: '#EBF0F4',
                    height: '182px',
                    border: `1px dashed ${
                      isError && !formik?.values?.logo_preview ? 'red' : '#645df6'
                    }`,
                    cursor: isUploading ? 'not-allowed' : 'pointer',
                    opacity: isUploading ? 0.6 : 1,
                  }}
                >
                  {isUploading ? (
                    <>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Uploading...</span>
                      </div>
                      <h4 className="fs-13px fw-500 mt-2">Uploading...</h4>
                    </>
                  ) : (
                    <>
                      <img src="/gsoft-admin-invoice-and-payment/upload-image.svg" alt="Upload" />
                      <h4 className="fs-13px fw-500">Upload logo</h4>
                      <input
                        type="file"
                        id="fileElem"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        onChange={(e) => handleFileChange(e.target.files)}
                        accept="image/*"
                        disabled={isUploading}
                      />
                      <label
                        htmlFor="fileElem"
                        className="button fs-13px"
                        style={{ cursor: isUploading ? 'not-allowed' : 'pointer' }}
                      >
                        Drag file or <span className="color-blue-active">Browse</span> logo image
                      </label>
                    </>
                  )}
                </div>

                {isError && !formik?.values?.logo_preview && (
                  <span className="invalid-message">
                    <sup>*</sup>
                    Logo is required
                  </span>
                )}

                <div className={`mt-3 ${uploadedFile ? '' : 'd-none'}`}>
                  <div
                    className="d-flex align-items-center justify-content-center rounded p-5 position-relative"
                    style={{
                      backgroundColor: '#EBF0F4',
                      minHeight: '181.99px',
                      maxHeight: '181.99px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={formik?.values?.logo_preview}
                      alt="Logo Preview"
                      style={{
                        width: `${width}%`,
                        maxHeight: '100%',
                        objectFit: 'contain',
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger position-absolute top-0 end-0 m-2"
                      onClick={handleClearLogo}
                      title="Clear Logo"
                      disabled={isUploading}
                    >
                      Clear
                    </button>
                  </div>

                  <div className="mt-3">
                    <label htmlFor="logoSizeRange" className="form-label">
                      Adjust Logo Size: {width}%
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      value={width}
                      className="range custom__range form-range custom-range"
                      id="logoSizeRange"
                      onChange={handleWidthChange}
                      disabled={isUploading}
                    />
                  </div>

                  {isUploading && (
                    <div className="mt-2">
                      <small className="text-muted">Uploading logo...</small>
                    </div>
                  )}
                  {formik?.values?.logo_url && (
                    <div className="mt-2">
                      <small className="text-success">✓ Logo uploaded successfully</small>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 d-flex gap-3">
                <button
                  type="button"
                  className="button__black"
                  onClick={handleUpdate}
                  disabled={isUploading}
                >
                  {isUploading ? 'Uploading...' : 'Update'}
                </button>
                <button
                  type="button"
                  className="button__white"
                  onClick={handleClearAll}
                  disabled={isUploading}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default EditLogoModal;
