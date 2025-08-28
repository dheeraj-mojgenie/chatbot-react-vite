import React, { useEffect, useState } from 'react';
import copy from 'copy-to-clipboard';
import moment from 'moment/moment';
import { Link } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import { ListcampaignDetails } from '../../../../../common/api-collection/Telephony/Campaign';

function CampaignDetailTopRignt({ id, type }) {
  const [contactList, setContactList] = useState([]);
  const [uploadListIds, setUploadListIds] = useState([]);
  const [didNumber, setDidNumber] = useState([]);
  const [normalizedData, setNormalizedData] = useState({});
  const [copyText, setCopyText] = useState('Copy');

  const handleCopy = (url) => {
    copy(url);
    setCopyText('Copied');
    setTimeout(() => {
      setCopyText('Copy');
    }, 3000);
  };

  useEffect(() => {
    if (!id) return;

    ListcampaignDetails(id)
      .then((result) => {
        const campaignId = result?.data?.id;
        const contactListIds = Array.isArray(result?.data?.relationships?.contactLists?.data)
          ? result?.data?.relationships?.contactLists?.data?.map((item) => item.id)
          : [];

        const listData = result.included?.filter((item) => contactListIds?.includes(item?.id));
        const contactLists = Array.isArray(listData)
          ? listData?.map((item) => item?.attributes?.name)
          : [];
        setContactList(contactLists || []);

        const numberIds = Array.isArray(result?.data?.relationships?.numberPlanRecords?.data)
          ? result?.data?.relationships?.numberPlanRecords?.data?.map((item) => item.id)
          : [];
        const filteredNumber = result.included?.filter((item) => numberIds?.includes(item?.id));
        const listNumber = Array.isArray(filteredNumber)
          ? filteredNumber?.map((item) => item?.attributes?.number)
          : [];
        const listNumberFilter = Array.isArray(listNumber)
          ? listNumber?.filter((item) => item !== undefined)
          : [];
        setDidNumber(listNumberFilter || []);

        const uploadIds = Array.isArray(result?.data?.relationships?.contacts?.data)
          ? result?.data?.relationships?.contacts?.data?.map((item) => item.id)
          : [];
        // const uploadData = result.included?.filter((item) => uploadIds?.includes(item?.id));
        // const uploadLists = uploadData?.map((item) => item?.attributes?.name);
        setUploadListIds(uploadIds || []);

        const normalizedResult = normalize(result);
        const telephonyCallCampaignsData = normalizedResult?.telephonyCallCampaigns;
        const campaignAttributes = telephonyCallCampaignsData[campaignId];
        setNormalizedData(campaignAttributes || {});
      })
      .catch(() => {
        setNormalizedData(null);
      });
  }, [id]);

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between">
        <h5 className="mt-0 fs-14px fw-500">Campaign ID:</h5>
        <div
          className="h-4 w-4 rounded d-flex align-items-center justify-content-center cursor-pointer voice-main-back-btn bg-black-hover"
          data-bs-toggle="tooltip"
          data-bs-placement="top"
          title="Edit"
          style={{ background: '#8190B7' }}
        >
          <Link to={`/campaigns/start-voice-blast/${type}/${id}`}>
            <img src="/campaign/edit-2.svg" alt="" />
          </Link>
        </div>
      </div>
      <div className="d-flex align-items-center gap-2">
        <p className="fs-13px fw-400 m-0">{normalizedData?.attributes?.campaignId || '_ '}</p>
        <span className="copy-outer position-relative">
          <span className="position-absolute copy-tooltip px-2 py-1 fs-11px text-white bg-black rounded-2">
            {copyText}
          </span>
          <img
            className="cursor-pointer copy-btn"
            src="/campaign/copy-link.svg"
            alt=""
            onClick={(e) => {
              e.preventDefault();
              handleCopy('934563817645342312231');
            }}
          />
        </span>
      </div>
      <div className="mt-4">
        <p className="m-0">
          <b>Make Call To</b>
          {contactList.length !== 0 ? '( Contact list)' : '(Upload CSV)'}
        </p>
      </div>
      <div className="mt-2 d-flex align-items-center gap-2 justify-content-sm-start flex-wrap">
        {Array.isArray(contactList) &&
          contactList.map((item, index) => (
            <span key={index} className="rounded px-2 py-1" style={{ background: '#F5DBB8' }}>
              {typeof item === 'object' && item.value ? item.value : item || '_'}
            </span>
          ))}
        {Array.isArray(uploadListIds) &&
          uploadListIds.map((item, index) => (
            <span key={index} className="rounded px-2 py-1" style={{ background: '#F5DBB8' }}>
              {typeof item === 'object' && item.value ? item.value : item || '_'}
            </span>
          ))}
      </div>
      <div className="mt-4">
        <p className="m-0">
          <b>DID Numbers</b>
        </p>
      </div>
      <div className="mt-2 d-flex align-items-center gap-2 justify-content-sm-start flex-wrap">
        {Array.isArray(didNumber) &&
          didNumber?.map((item, index) => (
            <span key={index} className="rounded px-2 py-1" style={{ background: '#CCE6FF' }}>
              {typeof item === 'object' && item.value ? item.value : item || '_'}
            </span>
          ))}
      </div>
      <div className="row mt-4">
        <div className="col-sm-3">
          <div className="mb-4">
            <h4 className="fs-13px fw-500 m-0">Call Type</h4>
            <p className="mt-1 mb-0">Transactional</p>
          </div>
        </div>
        <div className="col-sm-3">
          <div className="mb-4">
            <h4 className="fs-13px fw-500 m-0">Start on</h4>
            <p className="mt-1 mb-0">
              {moment(normalizedData?.attributes?.startsAt).format('DD/MM/YYYY, hh:mm A') || ''}
            </p>
          </div>
        </div>
        <div className="col-sm-3">
          <div className="mb-4">
            <h4 className="fs-13px fw-500 m-0">End by</h4>
            <p className="mt-1 mb-0">
              {moment(normalizedData?.attributes?.endsAt).format('DD/MM/YYYY, hh:mm A') || ''}
            </p>
          </div>
        </div>

        <div className="col-sm-3">
          <div className="mb-4">
            <h4 className="fs-13px fw-500 m-0">Retry limit</h4>
            {normalizedData?.attributes?.isRetryEnabled === 1 ? (
              <p className="mt-1 mb-0">{normalizedData?.attributes?.retryLimit}</p>
            ) : (
              '_'
            )}
          </div>
        </div>
        <div className="col-sm-3">
          <div className="mb-4">
            <h4 className="fs-13px fw-500 m-0">Retry interval</h4>
            {normalizedData?.attributes?.isRetryEnabled === 1 ? (
              <p className="mt-1 mb-0">{normalizedData?.attributes?.retryInterval} Minute</p>
            ) : (
              '_'
            )}
          </div>
        </div>
        <div className="col-sm-3">
          <div className="mb-4">
            <h4 className="fs-13px fw-500 m-0">Retry Method</h4>
            {normalizedData?.attributes?.isRetryEnabled === 1 ? (
              <p className="mt-1 mb-0">{normalizedData?.attributes?.retryStrategy}</p>
            ) : (
              '_'
            )}
          </div>
        </div>
        <div className="col-sm-4">
          <div className="mb-4">
            <h4 className="fs-13px fw-500 m-0">Retry Condition</h4>
            {normalizedData?.attributes?.isRetryEnabled === 1 &&
              Array.isArray(normalizedData?.attributes?.retryReasonCode) &&
              normalizedData?.attributes?.retryReasonCode?.map((item, index) => (
                <p
                  key={index}
                  className="mt-1 mb-0"
                  style={{ display: 'inline-flex', flexDirection: 'row' }}
                >
                  {index !== 0 && ', '}
                  {'if '}
                  {item === 'no-answer' ? 'No answer' : null}
                  {item === 'busy' ? 'Busy' : null}
                  {item === 'failed' ? 'Failed' : null}
                </p>
              ))}
            {(normalizedData?.attributes?.isRetryEnabled !== 1 ||
              !Array.isArray(normalizedData?.attributes?.retryReasonCode)) &&
              '_'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CampaignDetailTopRignt;
