/* eslint-disable no-nested-ternary */
import React, { useState, useRef, useEffect, useCallback } from 'react';
import CheckboxButton from '../CheckboxButton';
import ProgressComponent from './ProgressComponent';
import MomentaryFileUpload from '../../../../../common/api-collection/Common/MomentaryFileUpload';
import { SubmitKYC } from '../../../../../common/api-collection/KYC';
import useStore from '../../../store';
import {
  KycDocumentDelete,
  TenantIdByKycDocumentList,
} from '../../../../../common/api-collection/TenantAdmin/Tenant';

function Step3({ setToastAction, formik, clearData = false, setClearData, tenantId }) {
  const fileInputRef = useRef(null);
  const { KycDocumentUploads, setKycDocumentUploads } = useStore();
  const [uploadingDocuments, setUploadingDocuments] = useState(new Set());
  const [submittingDocuments, setSubmittingDocuments] = useState(new Set());
  const [uploadPercentage, setUploadPercentage] = useState({ docId: '', percentage: '' });
  const [currentUploadingDocId, setCurrentUploadingDocId] = useState(null);

  function mergeKycDocumentsWithMedia(kycDocuments, mediaData) {
    const mediaMap = new Map();
    mediaData.forEach((media) => {
      mediaMap.set(media.id, media.attributes);
    });
    const mergedData = kycDocuments.map((kycDoc) => {
      const result = {
        type: kycDoc.type,
        id: kycDoc.id,
        attributes: kycDoc.attributes,
        relationships: kycDoc.relationships,
      };
      if (kycDoc.relationships && kycDoc.relationships.media && kycDoc.relationships.media.data) {
        const mediaRelationships = kycDoc.relationships.media.data;
        mediaRelationships.forEach((mediaRef) => {
          if (mediaRef.type === 'media' && mediaMap.has(mediaRef.id)) {
            result.media = mediaMap.get(mediaRef.id);
          }
        });
      }
      return result;
    });
    return mergedData;
  }

  function mergeDocumentData(mainData, dbData) {
    const updatedDocuments = mainData?.documentData?.map((doc) => {
      const match = dbData?.find(
        (item) => parseInt(item.attributes?.specification_id, 10) === parseInt(doc.id, 10)
      );

      if (match) {
        const attributes = match.attributes || {};
        const media = match.media || {};

        return {
          ...doc,
          fileName: media?.file_name || doc.fileName,
          fileSize: media?.size || doc.fileSize,
          uploadedDate: attributes?.created_at || doc.uploadedDate,
          storageName: media?.original_url || doc.storageName,
          submitted: true,
          submissionId: match.id,
          status: attributes?.verified_at ? 'Verified' : doc.status,
          image: doc.image,
        };
      }

      return doc;
    });

    return {
      ...mainData,
      documentData: updatedDocuments,
    };
  }

  const fetchKycDocuments = useCallback(async () => {
    if (!tenantId) return;
    setKycDocumentUploads((prev) => ({ ...prev, isLoading: true }));
    try {
      const response = await TenantIdByKycDocumentList(tenantId);
      const dbData = mergeKycDocumentsWithMedia(response.data, response.included);
      setKycDocumentUploads({ data: dbData, isLoading: false });
      const updateLocalDoc = mergeDocumentData(KycDocumentUploads, dbData);
      const selectIds =
        updateLocalDoc?.documentData?.filter((d) => d.submissionId).map((d) => d.submissionId) ||
        [];
      setKycDocumentUploads({
        ...KycDocumentUploads,
        documentData: updateLocalDoc?.documentData,
        kycDocumentIds: selectIds,
        confirmation: selectIds.length > 0,
      });
      if (formik && JSON.stringify(formik.values.kycDocumentIds) !== JSON.stringify(selectIds)) {
        formik.setFieldValue('kycDocumentIds', selectIds);
        formik.setFieldValue('kycConfirmation', selectIds.length > 0);
      }
    } catch (error) {
      setKycDocumentUploads({ data: [], isLoading: false });
    }
  }, [tenantId, KycDocumentUploads, formik]);

  useEffect(() => {
    fetchKycDocuments();
  }, [tenantId]);

  useEffect(() => {
    if (clearData) {
      const clearedDocuments = KycDocumentUploads?.documentData?.map((doc) => ({
        ...doc,
        status: '',
        fileName: '',
        fileSize: '',
        uploadedDate: '',
        file: null,
        storageName: '',
        originalFileName: '',
        submitted: false,
        submissionId: null,
      }));
      setKycDocumentUploads({
        ...KycDocumentUploads,
        documentData: clearedDocuments,
        confirmation: false,
        kycDocumentIds: [],
      });
      if (formik) {
        formik.setFieldValue('kycDocumentIds', []);
        formik.setFieldValue('kycConfirmation', false);
      }
      setUploadingDocuments(new Set());
      setSubmittingDocuments(new Set());
      setUploadPercentage({ docId: '', percentage: '' });
      setCurrentUploadingDocId(null);
      if (setClearData && typeof setClearData === 'function') {
        setClearData(false);
      }
    }
  }, [clearData, setClearData]);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`;
  };

  const generateStandardFilename = (docType, originalFilename) => {
    const fileExtension = originalFilename.split('.').pop().toLowerCase();
    const baseNames = {
      1: 'Certificate_of_Incorporation',
      2: 'Service_Agreement',
      3: 'Tenant_PAN_Card',
      4: 'Tenant_Address_Proof',
    };
    const baseName = baseNames[docType] || docType.replace(/\s+/g, '_');
    const timestamp = new Date().getTime();
    return `${baseName}_${timestamp}.${fileExtension}`;
  };

  const addToUploadingSet = (docId) => {
    setUploadingDocuments((prev) => new Set([...prev, docId]));
  };

  const removeFromUploadingSet = (docId) => {
    setUploadingDocuments((prev) => {
      const newSet = new Set(prev);
      newSet.delete(docId);
      return newSet;
    });
  };

  const addToSubmittingSet = (docId) => {
    setSubmittingDocuments((prev) => new Set([...prev, docId]));
  };

  const removeFromSubmittingSet = (docId) => {
    setSubmittingDocuments((prev) => {
      const newSet = new Set(prev);
      newSet.delete(docId);
      return newSet;
    });
  };

  const handleFileInputChange = (event, docId) => {
    const file = event.target.files[0];
    if (!file) return;

    const MAX_FILE_SIZE = 4 * 1024 * 1024;

    if (file.size <= MAX_FILE_SIZE) {
      addToUploadingSet(docId);
      setCurrentUploadingDocId(docId);
      const formData = new FormData();
      const currentDoc = KycDocumentUploads.documentData.find((doc) => doc.id === docId);
      const standardizedFilename = generateStandardFilename(currentDoc.id, file.name);
      const renamedFile = new File([file], standardizedFilename, { type: file.type });
      formData.append('upload_file', renamedFile);

      MomentaryFileUpload(formData, (progress) => {
        setUploadPercentage({ docId, percentage: progress });
      })
        ?.then((response) => {
          const storageName = response?.data?.data?.attributes.storage_name || '';
          const updatedDocuments = KycDocumentUploads.documentData.map((doc) => {
            if (doc.id === docId) {
              return {
                ...doc,
                status: 'Verified',
                fileName: standardizedFilename,
                fileSize: formatFileSize(file.size),
                uploadedDate: new Date().toLocaleDateString(),
                file: renamedFile,
                storageName,
                originalFileName: file.name,
                submitted: false,
              };
            }
            return doc;
          });

          setKycDocumentUploads({
            ...KycDocumentUploads,
            documentData: updatedDocuments,
          });

          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'File uploaded successfully!',
          });
        })
        ?.catch((error) => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message || 'File upload failed',
          });
        })
        ?.finally(() => {
          removeFromUploadingSet(docId);
          setUploadPercentage({ docId: '', percentage: '' });
          setCurrentUploadingDocId(null);
        });
    } else {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'File size exceeds 4MB limit',
      });
    }
  };

  const submitKYC = (docId) => {
    const document = KycDocumentUploads.documentData.find((doc) => doc.id === docId);
    if (!document.storageName || document.storageName === '') {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'No file has been uploaded or storageName is missing',
      });
      return;
    }

    addToSubmittingSet(docId);

    const data = {
      type: 'telephony_kyc_document_uploads',
      attributes: {
        specification_id: parseInt(document.id, 10),
        document_image: document.storageName,
        organization_id: '',
      },
    };

    SubmitKYC(data)
      ?.then((res) => {
        const updatedDocuments = KycDocumentUploads.documentData.map((doc) => {
          if (doc.id === docId) {
            return {
              ...doc,
              submitted: true,
              submissionId: res?.data?.id,
            };
          }
          return doc;
        });

        const newKycDocumentIds = [...KycDocumentUploads.kycDocumentIds, res?.data?.id];

        setKycDocumentUploads({
          ...KycDocumentUploads,
          documentData: updatedDocuments,
          kycDocumentIds: newKycDocumentIds,
        });

        if (formik) {
          formik.setFieldValue('kycDocumentIds', newKycDocumentIds);
        }

        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Document submitted successfully!',
        });
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message || 'Error while submitting!',
        });
      })
      .finally(() => {
        removeFromSubmittingSet(docId);
      });
  };

  const handleAgreementChange = (isChecked) => {
    setKycDocumentUploads({
      ...KycDocumentUploads,
      confirmation: isChecked,
    });
    if (formik) {
      formik.setFieldValue('kycConfirmation', isChecked);
    }
  };

  const handleFileDelete = (docId) => {
    const updatedDocuments = KycDocumentUploads.documentData?.map((doc) => {
      if (doc.id === docId) {
        return {
          ...doc,
          status: '',
          fileName: '',
          fileSize: '',
          uploadedDate: '',
          file: null,
          storageName: '',
          originalFileName: '',
          submitted: false,
        };
      }
      return doc;
    });
    setKycDocumentUploads({
      ...KycDocumentUploads,
      documentData: updatedDocuments,
    });
  };

  const handleFileUpload = (docId) => {
    fileInputRef.current.click();
    fileInputRef.current.onchange = (e) => handleFileInputChange(e, docId);
  };

  const handleKycDelete = (docId) => {
    KycDocumentDelete(docId)?.then(() => {});
    const docToDelete = KycDocumentUploads.documentData.find((doc) => doc.id === docId);
    const updatedDocuments = KycDocumentUploads.documentData?.map((doc) => {
      if (doc.id === docId) {
        return {
          ...doc,
          status: '',
          fileName: '',
          fileSize: '',
          uploadedDate: '',
          file: null,
          storageName: '',
          originalFileName: '',
          submitted: false,
          submissionId: null,
        };
      }
      return doc;
    });

    const updatedKycDocumentIds = KycDocumentUploads.kycDocumentIds.filter(
      (id) => id !== docToDelete?.submissionId
    );

    setKycDocumentUploads({
      ...KycDocumentUploads,
      documentData: updatedDocuments,
      kycDocumentIds: updatedKycDocumentIds,
    });

    if (formik) {
      formik.setFieldValue('kycDocumentIds', updatedKycDocumentIds);
    }

    setToastAction({
      isVisible: true,
      type: 'success',
      message: 'Document deleted successfully!',
    });
  };

  return (
    <div>
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        accept=".jpg,.jpeg,.png,.pdf,.docx,.xml"
      />
      <h4 className="fs-14px fw-500 mt-0 mb-4 pt-2">Tenant Details</h4>
      <div>
        {KycDocumentUploads?.documentData?.map((item, index) => {
          const docId = item.id;
          const isUploading = uploadingDocuments.has(docId);
          const isSubmitting = submittingDocuments.has(docId);
          const isCurrentlyUploading = currentUploadingDocId === docId;
          const hasValidationError = formik && formik.submitCount > 1 && !item.submitted;

          return (
            <div
              className="p-4 rounded-2 mb-2 d-flex justify-content-between flex-wrap"
              style={{
                border: hasValidationError ? '1px solid #dc3545' : '1px solid #0000001A',
                boxShadow: '0px 2px 4px 0px #0000001F',
              }}
              key={item.id || index}
            >
              <div className="d-flex align-items-center gap-3">
                <div>
                  <img src={item.image} alt="" />
                </div>
                <div>
                  <h4 className="fs-13px fw-500 mb-1">
                    {item.name} <span className="text-danger">*</span>
                  </h4>
                  {item.status === 'Verified' ? (
                    <div>
                      <a className="fs-12px color-blue-active m-0 d-inline-block" href="#/">
                        {item.fileName}
                      </a>
                    </div>
                  ) : (
                    <p className="fs-12px text-secondary m-0">
                      Max. file size 4 MB. (Accept jpg, png, pdf, docx, xml)
                    </p>
                  )}
                </div>
              </div>
              <div className="d-flex align-items-center gap-4">
                {item.status === 'Verified' && (
                  <div>
                    <p className="m-0 fs-12px text-secondary">
                      {item.fileSize} | Uploaded on: {item.uploadedDate}
                    </p>
                  </div>
                )}
                {isCurrentlyUploading && uploadPercentage?.docId === docId && (
                  <ProgressComponent percentage={uploadPercentage?.percentage} />
                )}
                <div className="d-flex gap-2">
                  {item.status === 'Verified' && !item.submitted ? (
                    <>
                      <button
                        type="button"
                        className="button-red"
                        onClick={() => handleFileDelete(docId)}
                        disabled={isUploading || isSubmitting}
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        className="button__white"
                        onClick={() => submitKYC(docId)}
                        disabled={isUploading || isSubmitting}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                      </button>
                    </>
                  ) : item.submitted ? (
                    <div className="d-flex align-items-center">
                      <span className="text-success fs-12px">
                        <button
                          type="button"
                          className="button-red"
                          onClick={() => handleKycDelete(docId)}
                          disabled={isUploading || isSubmitting}
                        >
                          Delete
                        </button>
                      </span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="button__white"
                      onClick={() => handleFileUpload(docId)}
                      disabled={isUploading || isSubmitting}
                    >
                      {isUploading ? 'Uploading...' : 'Upload'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="d-flex gap-1 mt-3">
        <div>
          <CheckboxButton
            title=""
            id="kyc-checkbox-id"
            onChange={(e) => handleAgreementChange(e.target.checked)}
            checked={KycDocumentUploads.confirmation}
            isInvalid={
              formik && formik.submitCount > 1 && KycDocumentUploads.confirmation === false
            }
          />
        </div>

        <div>
          <p className="fs-13px m-0">
            I agree to the Gsoft comm{' '}
            <a href="#/" className="color-blue-active">
              user agreement
            </a>{' '}
            and{' '}
            <a href="#/" className="color-blue-active">
              privacy policy
            </a>
            .<span className="text-danger">*</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Step3;
