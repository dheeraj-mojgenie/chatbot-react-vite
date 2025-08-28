/* eslint-disable react/jsx-curly-newline */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable no-nested-ternary */
import React from 'react';
import moment from 'moment';
import { Link } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function KycVerifyContent({ data, isLoading, kycSpecifications, setIsModalOpen }) {
  const handleDownload = async () => {
    const fileUrl = '/csv/leads_example.csv';
    const response = await fetch(fileUrl);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Agreement_service_2023.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getDocumentNameById = (docId) => {
    const document = kycSpecifications?.find((doc) => parseInt(doc.id, 10) === parseInt(docId, 10));
    return document?.attributes?.name || null;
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

  return (
    <div className="p-4 rounded border shadow-1 bg-white">
      <h4 className="mb-4 fs-15px fw-500">KYC Document List</h4>
      <div className="">
        <div className="row">
          {data?.map((item, index) => (
            <div className="col-lg-4 col-md-6" style={{ marginBottom: '1.5rem' }} key={index}>
              <div
                className="p-4 rounded-2"
                style={{ border: '1px solid #A5B3D56B', boxShadow: '0px 2px 4px 0px #0000001F' }}
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <div>
                      <img src="/tenant/kyc-document-img.svg" alt="logo" />
                    </div>
                    <div>
                      <h4 className="fs-13px m-0 fw-500">
                        {getDocumentNameById(item?.attributes?.specification_id)}
                      </h4>
                    </div>
                  </div>
                  <div>
                    {item?.attributes?.rejected_at ? (
                      <span
                        className="d-inline-block px-2 py-1 rounded fs-12px"
                        style={{ backgroundColor: '#F7D3D3', color: '#D21E1E' }}
                      >
                        Rejected
                      </span>
                    ) : item?.attributes?.verified_at ? (
                      <span
                        className="d-inline-block px-2 py-1 rounded fs-12px"
                        style={{ backgroundColor: '#0FA77933', color: '#0FA779' }}
                      >
                        Verified
                      </span>
                    ) : (
                      <span
                        className="d-inline-block px-2 py-1 rounded fs-12px"
                        style={{ backgroundColor: '#F9942233', color: '#C55C21' }}
                      >
                        Pending
                      </span>
                    )}
                  </div>
                </div>
                <div className="rounded-2 p-4" style={{ backgroundColor: '#EFF5FA' }}>
                  <div className="d-flex gap-3 justify-content-between align-items-end flex-wrap">
                    <div>
                      <Link
                        to={item.linkAddress}
                        className="color-blue-active fs-13px mb-2 d-inline-block"
                      >
                        {item?.media?.file_name}
                      </Link>
                      <p className="fs-13px mb-2 text-secondary">
                        Size:{' '}
                        <span className="text-primary">{formatFileSize(item?.media?.size)}</span>
                      </p>
                      <p className="fs-13px m-0 text-secondary">
                        Uploaded on:{' '}
                        <span className="text-primary">
                          {moment(item?.media?.updated_at).format('DD-MM-YYYY ')}
                        </span>
                      </p>
                    </div>
                    <div>
                      <div className="d-flex align-items-center gap-4">
                        <Link
                          to={item?.linkAddress}
                          className=""
                          data-tooltip-id={item?.id}
                          title="View File"
                        >
                          <img src="/tenant/view.svg" alt="" />
                        </Link>
                        <button
                          type="button"
                          className="border-0 p-0 bg-transparent"
                          data-tooltip-id={`${item?.id}-download`}
                          onClick={handleDownload}
                        >
                          <Tooltip id={`${item?.id}-download`} content="Download" place="top" />
                          <img src="/tenant/download.svg" alt="" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 d-flex align-items-center justify-content-between gap-3">
                  <div className="d-flex gap-3">
                    <button
                      type="button"
                      className="button__black"
                      onClick={() =>
                        setIsModalOpen({
                          isVisible: true,
                          type: 'approve-certificate',
                          id: item?.id,
                          fileName: item.name,
                        })
                      }
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="button__white"
                      onClick={() =>
                        setIsModalOpen({
                          isVisible: true,
                          type: 'reject-certificate',
                          id: item?.id,
                          fileName: item.name,
                        })
                      }
                    >
                      Reject
                    </button>
                  </div>
                  <div className="tenant-notes" data-tooltip-id={`${item?.id}-notes`}>
                    <a href="#/" className="fs-13px m-0 d-block" style={{ color: '#333333' }}>
                      <Tooltip
                        id={`${item?.id}-notes`}
                        content="Document uploaded in corrupted. Pleased upload new document"
                        place="top"
                      />
                      <img src="/tenant/message-text-notification.svg" className="me-2" alt="" />
                      Notes
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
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
          {data?.length === 0 && !isLoading && <NoMatchingRecords title="NO KYC Documents" />}
        </div>
      </div>
    </div>
  );
}

export default KycVerifyContent;
