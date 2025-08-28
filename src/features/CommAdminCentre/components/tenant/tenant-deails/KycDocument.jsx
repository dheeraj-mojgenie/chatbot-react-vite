/* eslint-disable no-nested-ternary */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import useStore from '../../../store';

function KycDocument({
  docId,
  status,
  docUrl,
  reson,
  name,
  document,
  image,
  size,
  key,
  handleDownload,
}) {
  const { setDocUrl, setKycStatus } = useStore();
  const navigate = useNavigate();

  return (
    <div
      className="p-3 rounded mb-3"
      style={{
        boxShadow: '0px 2px 4px 0px #0000001F',
        border: '1px solid #A5B3D575',
      }}
      key={key}
    >
      <div className="d-flex align-items-center justify-content-between mb-1">
        <div className="d-flex align-items-center gap-2">
          <div>
            <img src={image} alt="" style={{ verticalAlign: 'top' }} />
          </div>
          <div>
            <h4 className="fs-13px fw-normal m-0">{name}</h4>
          </div>
        </div>
        <div>
          {status === 'rejected' ? (
            <span
              className="d-inline-block px-2 py-1 rounded fs-12px"
              style={{ backgroundColor: '#F7D3D3', color: '#D21E1E' }}
            >
              Rejected
            </span>
          ) : status === 'verified' ? (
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
      <a
        href="#/"
        className="p-0 border-0 bg-transparent color-blue-active my-1"
        onClick={(e) => {
          e.preventDefault();
          setDocUrl(docUrl);
          setKycStatus(status);
          navigate(`/comm-admin-centre/kyc-certificate/${docId}`);
        }}
      >
        {document}
      </a>
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <p className="m-0 fs-13px">
            <span className="text-secondary">Size: </span>
            {size}
          </p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="border-0 bg-transparent"
            style={{ padding: '1px', paddingLeft: '2px', paddingRight: '2px' }}
          >
            <img
              src="/tenant/message.svg"
              alt=""
              style={{ paddingLeft: '4px', paddingRight: '4px' }}
              data-tooltip-id={docId}
            />
            <Tooltip
              id={docId}
              content={reson}
              place="top"
              style={{
                borderRadius: '5px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
          </button>
          <a
            href="#/"
            className="border-0 bg-transparent"
            style={{ padding: '1px', paddingLeft: '2px', paddingRight: '2px' }}
            onClick={(e) => {
              e.preventDefault();
              setDocUrl(docUrl);
              navigate(`/comm-admin-centre/kyc-certificate/${docId}`);
            }}
          >
            <img
              src="/tenant/view.svg"
              alt=""
              style={{ paddingLeft: '4px', paddingRight: '4px' }}
            />
          </a>
          <button
            type="button"
            className="border-0 bg-transparent"
            style={{ padding: '1px', paddingLeft: '2px', paddingRight: '2px' }}
            onClick={() => handleDownload(name, docUrl)}
          >
            <img
              src="/tenant/download.svg"
              alt=""
              style={{ paddingLeft: '4px', paddingRight: '4px' }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default KycDocument;
