import React, { useEffect, useState } from 'react';

function UserListingInbox({
  title,
  subtitle,
  time,
  username,
  socialMedia,
  active,
  borderColor,
  setSelectedSession,
  data,
  onMobileView,
  setOnMobileView,
  contactId,
  selectedSessionContactId,
}) {
  const [latestMessageAvailable, setLatestMessageAvailable] = useState(false);
  const getFileImage = (type) => {
    if (type === 'pdf') {
      return 'pdf.svg';
    }
    if (type === 'png') {
      return 'image-src.svg';
    }
    if (type === 'docx') {
      return 'word-src.svg';
    }
    if (type === 'xlsx') {
      return 'excel-src.svg';
    }
    return null;
  };

  const isLatestMessageAvailable = () => {
    const latestMessages = localStorage.getItem('latestMessages')
      ? JSON.parse(localStorage.getItem('latestMessages'))
      : [];

    if (latestMessages) {
      const exists = latestMessages.some((item) => item.contactId === contactId);
      setLatestMessageAvailable(exists);
    }
  };

  useEffect(() => {
    isLatestMessageAvailable(selectedSessionContactId);
  }, [contactId, selectedSessionContactId]);
  return (
    <div
      className={`card-list card ${active} rounded border-0 position-relative p-3`}
      onClick={() => {
        setSelectedSession(data);
        setOnMobileView({ ...onMobileView, panelLeft: false, chatExpand: true });
      }}
    >
      {/* <div className={isNewMessageAvailable ? 'new-message-dot' : 'd-none'}> */}
      <div className={latestMessageAvailable ? 'new-message-dot' : 'd-none'}>
        <i className="card-circle-org dot-height bg-blue float-end mt-1 d-block rounded-circle" />
      </div>
      <div className="d-flex">
        <div className="card-round d-flex flex-nowrap">
          <div className="avatar h-6 w-6 d-inline-flex align-items-center justify-content-center text-center text  text-uppercase bg-light-blue rounded-circle position-relative fs-3 border-green" />
        </div>
        <div className="ps-3 w-100">
          <div className="d-flex">
            <div>
              <span
                className="fs-13px d-block fw-500 text-primary text-truncate card-truncate"
                data-bs-toggle="tooltip"
                data-bs-title={title}
              >
                {title}
              </span>
              {subtitle?.attributes?.message && (
                <span className="text-primary fs-12px d-block mt-1 text-truncate card-truncate">
                  {subtitle?.attributes?.message}
                </span>
              )}
              {subtitle?.attributes?.media_url && subtitle?.attributes?.type === 'Image' && (
                <img src="/assets/image-src.svg" alt="" />
              )}
              {subtitle?.attributes?.media_url && subtitle?.attributes?.type === 'Document' && (
                <img
                  src={`/assets/${getFileImage(subtitle?.attributes?.file?.extension)}`}
                  alt=""
                />
              )}
            </div>
          </div>
          <div className="d-flex align-items-center mt-3">
            <span className="card-time fs-12px text-mist-gray fw-normal">{time}</span>
            <a
              className={`text-contrast-blue d-flex fs-12 fw-normal bg-transparent d-flex align-items-center rounded-pill py-1 px-2 chat-${borderColor} ms-auto`}
              href="/#"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <i>
                <img className="me-1" src={socialMedia} alt="" width="17px" height="17px" />
              </i>
              {username}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserListingInbox;
