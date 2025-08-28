import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import normalize from 'json-api-normalizer';
import { ListcampaignDetails } from '../../../../../common/api-collection/Telephony/Campaign';

function CampaignDetailHeader({ setShowModal, id, type }) {
  const [isDropdown, setIsDropdown] = useState(false);

  const [normalizedData, setNormalizedData] = useState();
  const activateHandler = () => {
    setShowModal({
      isVisible: true,
      type: 'activate-Modal',
      title: normalizedData?.attributes?.name,
      id: parseInt(id, 10),
    });
  };
  const deactivateHandler = () => {
    setShowModal({
      isVisible: true,
      type: 'deactivate-Modal',
      title: normalizedData?.attributes?.name,
      id: parseInt(id, 10),
    });
  };
  const duplicateHandler = () => {
    setShowModal({
      isVisible: true,
      type: 'duplicate-Modal',
      title: normalizedData?.attributes?.name,
      id: parseInt(id, 10),
    });
  };
  const archiveHandler = () => {
    setShowModal({
      isVisible: true,
      type: 'archive-Modal',
      title: normalizedData?.attributes?.name,
      id: parseInt(id, 10),
    });
  };

  const deleteHandler = () => {
    setShowModal({
      isVisible: true,
      type: 'delete-Modal',
      title: normalizedData?.attributes?.name,
      id: parseInt(id, 10),
    });
  };

  useEffect(() => {
    if (!id) return;

    ListcampaignDetails(id)
      .then((result) => {
        const campaignId = result?.data?.id;

        const normalizedResult = normalize(result);
        const telephonyCallCampaignsData = normalizedResult?.telephonyCallCampaigns;
        const campaignAttributes = telephonyCallCampaignsData[campaignId];
        setNormalizedData(campaignAttributes);
      })
      .catch(() => {});
  }, [id]);

  return (
    <div className="p-3 rounded bg-white shadow mb-3 position-relative pe-5">
      <div className="d-flex align-ites-center justify-content-between flex-lg-row flex-column">
        <div className="d-flex align-items-center gap-3 flex-wrap">
          <Link
            to="/campaigns"
            className="rounded d-flex align-items-center justify-content-center cursor-pointer fs-15px bg-black-hover voice-main-back-btn"
            style={{ width: '30px', height: '30px', background: '#E6E8F6' }}
          >
            <img src="/campaign/back-small-arrow.svg" alt="" />
          </Link>
          <div>
            <img src="/campaign/call-chat-1.svg" alt="" />
          </div>
          <div>
            <h4 className="m-0 fs-15px fw-500">{normalizedData?.attributes?.name}</h4>
          </div>
          <div>
            <p className="text-secondary fs-13px m-0">
              ({type === 'voice-blast' ? 'Voice Blast' : 'Predictive Dialing'})
            </p>
          </div>
          <div>
            <p
              className="m-0 py-1 px-2 rounded fs-13px fw-500"
              style={{ background: '#9BDFC4', color: '#0C7455' }}
            >
              {normalizedData?.attributes?.status}
            </p>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3 mt-lg-0 mt-3">
          <div>
            <p className="fs-13px m-0">
              Created by: <b>{normalizedData?.attributes?.account_name || '_'}</b>
              <span className="d-inline-block mx-3">|</span>Start on:{' '}
              <b> {moment(normalizedData?.attributes?.startsAt).format('DD/MM/YYYY, hh:mm A')}</b>
            </p>
          </div>
          <div className="dropdown position-absolute" style={{ right: '12px', top: '17px' }}>
            <a
              className=""
              href="#/"
              role="button"
              // id="dropdownMenuLink"
              // data-bs-toggle="dropdown"
              // aria-expanded="false"
              onClick={(e) => {
                e.preventDefault();
                setIsDropdown(!isDropdown);
              }}
            >
              <img src="/campaign/3-dot-horizontal.svg" alt="" />
            </a>
            {normalizedData?.attributes?.isActive === 1 && (
              <ul
                className={`dropdown-menu p-2 ${isDropdown ? 'show' : ''}`}
                style={{ position: 'absolute', right: '0' }}
              >
                <li>
                  <a
                    className="dropdown-item bg-seaShell-hover p-2"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      deactivateHandler();
                      setIsDropdown(false);
                    }}
                  >
                    Deactivate
                  </a>
                </li>
                <li>
                  <Link
                    className="dropdown-item bg-seaShell-hover p-2"
                    to={`/campaigns/start-voice-blast/${type}/${id}`}
                  >
                    Edit
                  </Link>
                </li>
                <li>
                  <a
                    className="dropdown-item bg-seaShell-hover p-2"
                    href="#/"
                    id="archive"
                    onClick={(e) => {
                      e.preventDefault();
                      archiveHandler();
                      setIsDropdown(false);
                    }}
                  >
                    Archive
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item bg-seaShell-hover p-2"
                    href="#/"
                    id="duplicate"
                    onClick={(e) => {
                      e.preventDefault();
                      duplicateHandler();
                      setIsDropdown(false);
                    }}
                  >
                    Duplicate
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item bg-seaShell-hover p-2"
                    href="#/"
                    id="delete"
                    onClick={(e) => {
                      e.preventDefault();
                      deleteHandler();
                      setIsDropdown(false);
                    }}
                  >
                    Delete
                  </a>
                </li>
              </ul>
            )}

            {normalizedData?.attributes?.isActive === 0 && (
              <ul
                className={`dropdown-menu p-2 ${isDropdown ? 'show' : ''}`}
                style={{ position: 'absolute', right: '0' }}
              >
                <li>
                  <a
                    className="dropdown-item bg-seaShell-hover p-2"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      activateHandler();
                      setIsDropdown(false);
                    }}
                  >
                    Activate
                  </a>
                </li>
                <li>
                  <Link
                    className="dropdown-item bg-seaShell-hover p-2"
                    to={`/campaigns/start-voice-blast/${type}/${id}`}
                  >
                    Edit
                  </Link>
                </li>
                <li>
                  <a
                    className="dropdown-item bg-seaShell-hover p-2"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      archiveHandler();
                      setIsDropdown(false);
                    }}
                  >
                    Archive
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item bg-seaShell-hover p-2"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      duplicateHandler();
                      setIsDropdown(false);
                    }}
                  >
                    Duplicate
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item bg-seaShell-hover p-2"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      deleteHandler();
                      setIsDropdown(false);
                    }}
                  >
                    Delete
                  </a>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CampaignDetailHeader;
