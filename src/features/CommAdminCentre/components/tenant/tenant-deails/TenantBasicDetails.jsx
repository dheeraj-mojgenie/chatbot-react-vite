/* eslint-disable react/jsx-curly-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import KycDocument from './KycDocument';
import '../../../../../styles/scss/pages/tenant/button.scss';
import {
  GetKycSpecifications,
  ResendEmailVerificationOTP,
  TenantDetailsLists,
  TenantIdByKycDocumentList,
} from '../../../../../common/api-collection/TenantAdmin/Tenant';
import useStore from '../../../store';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';

function TenantBasicDetails({ tenantId }) {
  const { setToastAction } = useStore();
  const [refresh, setRefresh] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [kycSpecifications, setKycSpecifications] = useState([]);
  const [tenantDetails, setTenantDetailsLists] = useState({
    data: [],
    isLoading: false,
  });
  const [kycDocumentData, setKycDocumentData] = useState({
    data: [],
    isLoading: false,
  });

  const handleCommonApiCall = async ({
    apiCall,
    data,
    id,
    onSuccess = () => {},
    onError = () => {},
    successMessage = 'Action completed successfully',
  }) => {
    try {
      setIsLoading(true);
      await apiCall(data, id);
      setRefresh((prev) => !prev);
      setToastAction({
        isVisible: true,
        type: 'success',
        message: successMessage,
      });
      onSuccess();
    } catch (error) {
      const status = error?.response?.status;
      const fallbackMessage = 'Something went wrong!';
      const errorMessage = error?.response?.data?.message || fallbackMessage;

      setToastAction({
        isVisible: true,
        type: 'failed',
        message: status === 500 || status === 404 ? fallbackMessage : errorMessage,
      });

      onError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const mergeObjDataStructures = (mainObject, dataArray) => {
    const result = JSON.parse(JSON.stringify(mainObject));
    if (result.relationships) {
      Object.keys(result.relationships).forEach((relationKey) => {
        const relationship = result.relationships[relationKey];
        if (relationship.data) {
          const relationType = relationship.data.type;
          const relationId = relationship.data.id;
          const matchingObject = dataArray.find(
            (item) => item.type === relationType && item.id === relationId
          );
          if (matchingObject) {
            result[relationKey] = {
              type: matchingObject.type,
              id: matchingObject.id,
              ...matchingObject.attributes,
            };
          }
        }
      });
      delete result.relationships;
    }

    return result;
  };

  function mergeKycDocumentsWithMedia(kycDocuments, mediaData) {
    const mediaMap = new Map();
    mediaData?.forEach((media) => {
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

  useEffect(() => {
    setTenantDetailsLists({
      ...tenantDetails,
      isLoading: true,
    });

    TenantDetailsLists(tenantId)?.then((response) => {
      const convertArraytoObj = mergeObjDataStructures(response?.data, response?.included);
      // const organizationId = convertArraytoObj?.owner?.organization_id;
      setTenantDetailsLists({
        data: convertArraytoObj || {},
        isLoading: false,
      });

      TenantIdByKycDocumentList(tenantId)?.then((res) => {
        const convertArraytoObj2 = mergeKycDocumentsWithMedia(res?.data, res?.included);
        setKycDocumentData({
          data: convertArraytoObj2 || [],
          isLoading: false,
        });
      });
    });

    GetKycSpecifications()?.then((response) => {
      setKycSpecifications(response?.data);
    });
  }, [refresh, tenantId]);

  const VerifyEmailHandler = (emailId, email) => {
    if (isLoading) return;
    const data = {
      type: 'users',
      id: parseInt(emailId, 10),
      attributes: {
        email,
      },
    };
    handleCommonApiCall({
      apiCall: ResendEmailVerificationOTP,
      data,
      id: parseInt(emailId, 10),
      successMessage: 'email veryfyed',
    });
  };

  const handleDownload = (fileName, fileUrl) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatFileSize = (bytes) => {
    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }
    if (bytes >= 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    }
    return `${bytes} Bytes`;
  };

  const getDocumentNameById = (id) => {
    const document = kycSpecifications?.find((doc) => doc.id === String(id));
    return document?.attributes?.name || null;
  };

  return (
    <div>
      <div className="row">
        <div className="col-lg-7 basic-detail-section">
          <div>
            <h4 className="fs-13px fw-500 mb-3">Basic Details</h4>
            <div className="row">
              <div className="col-lg-6 mb-3">
                <div>
                  <label htmlFor="" className="fs-13px text-secondary">
                    SID
                  </label>
                  <p className="m-0 fs-13px color-blue-active">
                    {tenantDetails?.data?.attributes?.customer_id || '___'}
                  </p>
                </div>
              </div>
              <div className="col-lg-6 mb-3">
                <div>
                  <label htmlFor="" className="fs-13px text-secondary">
                    Tenant Name
                  </label>
                  <p className="m-0 fs-13px color-blue-active">
                    {tenantDetails?.data?.attributes?.name}
                  </p>
                </div>
              </div>
              <div className="col-lg-6 mb-3">
                <div>
                  <label htmlFor="" className="fs-13px text-secondary">
                    Email
                  </label>
                  <div className="m-0 fs-13px color-blue-active d-flex flex-wrap align-items-center gap-3">
                    <span>{tenantDetails?.data?.owner?.email}</span>
                    {!tenantDetails?.data?.owner?.email_verified_at && (
                      <span style={{ color: '#D21E1E' }}>Not Verified.</span>
                    )}
                    {tenantDetails?.data?.owner?.email_verified_at && (
                      <div className="d-flex align-items-center gap-1">
                        <img src="/tenant/dark-green-circle-tick.svg" alt="" />
                        <span style={{ color: '#0FA779' }}>Verified</span>
                      </div>
                    )}
                    {!tenantDetails?.data?.owner?.email_verified_at && (
                      <span
                        role="button"
                        onClick={() =>
                          VerifyEmailHandler(
                            tenantDetails?.data?.id,
                            tenantDetails?.data?.owner?.email
                          )
                        }
                      >
                        Resent link
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="col-lg-6 mb-3">
                <div>
                  <label htmlFor="" className="fs-13px text-secondary">
                    Phone
                  </label>
                  <div className="m-0 fs-13px color-blue-active d-flex flex-wrap align-items-center gap-3">
                    <span className="text-primary">{tenantDetails?.data?.owner?.phone}</span>
                    {!tenantDetails?.data?.owner?.phone_verified_at && (
                      <span style={{ color: '#D21E1E' }}>Not Verified.</span>
                    )}
                    {tenantDetails?.data?.owner?.phone_verified_at && (
                      <div className="d-flex align-items-center gap-1">
                        <img src="/tenant/dark-green-circle-tick.svg" alt="" />
                        <span style={{ color: '#0FA779' }}>Verified</span>
                      </div>
                    )}
                    {!tenantDetails?.data?.owner?.phone_verified_at && (
                      <span
                        role="button"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Resent link
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="col-lg-6 mb-3">
                <div>
                  <label htmlFor="" className="fs-13px text-secondary">
                    Zip Code
                  </label>
                  <p className="m-0 fs-13px">{tenantDetails?.data?.attributes?.pincode || '___'}</p>
                </div>
              </div>
              <div className="col-lg-6 mb-3">
                <div>
                  <label htmlFor="" className="fs-13px text-secondary">
                    Created On
                  </label>
                  <p className="m-0 fs-13px">
                    {moment(tenantDetails?.data?.owner?.created_at).format('DD-MM-YYYY ')}
                  </p>
                </div>
              </div>
              <div className="col-lg-12 mb-3">
                <div>
                  <label htmlFor="" className="fs-13px text-secondary">
                    Address
                  </label>
                  <p className="m-0 fs-13px">{tenantDetails?.data?.attributes?.address}</p>
                </div>
              </div>
              <div className="col-lg-6 mb-3">
                <div>
                  <label htmlFor="" className="fs-13px text-secondary">
                    Location
                  </label>
                  <p className="m-0 fs-13px">{tenantDetails?.data?.country?.name}</p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <Link
                to={`/comm-admin-centre/edit-tenant/${tenantDetails?.data?.id}`}
                className="button__white"
              >
                Modify Basic Details
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="ms-lg-4">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h4 className="fs-13px fw-500 m-0">KYC Documents</h4>
              <Link
                className="fs-13px color-blue-active"
                to={`/comm-admin-centre/kyc-verify/${tenantId}`}
              >
                Manage KYC
              </Link>
            </div>
            <div>
              <div>
                {kycDocumentData?.data?.map((item, index) => (
                  <KycDocument
                    docId={item?.id}
                    // status={
                    //   item?.attributes?.rejected_at
                    //     ? 'rejected'
                    //     : item?.attributes?.verified_at
                    //     ? 'verified'
                    //     : 'pending'
                    // }
                    status={item?.attributes?.status}
                    docUrl={item?.attributes?.media_url}
                    reson={item?.attributes?.rejection_reason}
                    name={getDocumentNameById(item?.attributes?.specification_id)}
                    document={item?.media?.file_name}
                    image={item?.media?.image || '/tenant/document.svg'}
                    size={formatFileSize(item?.media?.size)}
                    key={index}
                    handleDownload={handleDownload}
                  />
                ))}
                {kycDocumentData?.isLoading && (
                  <div
                    style={{
                      width: '100%',
                      height: 'max-content',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: '5rem',
                    }}
                  >
                    <SpinningLoader />
                  </div>
                )}
                {kycDocumentData?.data?.length === 0 && !kycDocumentData?.isLoading && (
                  <NoMatchingRecords title="NO KYC Documents" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TenantBasicDetails;
