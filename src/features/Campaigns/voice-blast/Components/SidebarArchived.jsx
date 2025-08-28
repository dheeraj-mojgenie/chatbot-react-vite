import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SidebarArchived({ active }) {
  const navigate = useNavigate();

  const borderBottom = {
    borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
  };

  const iconBox = {
    width: '35px',
    height: '35px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const disabled = {
    opacity: '0.5',
    pointerEvents: 'none',
  };

  return (
    <div className="p-4 rounded shadow-1 bg-white scroll-custom campaigns-sidebar-custom-width">
      <div className="d-flex align-items-center gap-2 mb-5 pb-3 mx-n4 px-4 ">
        <a
          href="#/"
          className="rounded d-flex align-items-center justify-content-center cursor-pointer fs-15px bg-black-hover voice-main-back-btn"
          style={{ width: '30px', height: '30px', background: '#E6E8F6' }}
          onClick={() => navigate(-1)}
        >
          <img src="/campaign/back-small-arrow.svg" alt="" />
        </a>
        <h4 className="fs-15px fw-500 m-0">Archived Campaigns</h4>
      </div>
      <h4 className="fs-13px fw-500 mb-4">Select Campaigns</h4>
      <ul className="pb-4">
        <li
          className={`${active === '1' || active === '1b' ? 'active bg-titan-water' : ''} rounded`}
          style={active === '1' || active === '1b' ? {} : borderBottom}
        >
          <div className="px-3 py-3 d-flex justify-content-between cursor-pointer">
            <div className="d-flex align-items-center gap-3">
              <div>
                <div style={iconBox} className="">
                  <img src="/campaign/call-chat-1.svg" alt="" />
                </div>
              </div>
              <div>
                <h5
                  className={`fs-13px fw-500 mt-0 mb-0 ${
                    active === '1' || active === '1b' ? 'color-blue-active' : ''
                  }`}
                >
                  Call Campaign
                </h5>
              </div>
            </div>
            {active === '1' ||
              (active === '1b' && (
                <span
                  className="rounded-circle bg-blue-active"
                  style={{ width: '7px', height: '7px', marginTop: '12px' }}
                />
              ))}
          </div>
          <div />
        </li>
        <li
          className="px-3 py-3 d-flex bg-titan-water-hover justify-content-between cursor-pointer"
          style={borderBottom}
        >
          <div className="d-flex align-items-center gap-3">
            <div>
              <div style={iconBox} className="">
                <img src="/campaign/message-notif.svg" alt="" />
              </div>
            </div>
            <div>
              <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">SMS Campaign</h5>
            </div>
          </div>
        </li>
        <li
          className="px-3 py-3 d-flex bg-titan-water-hover justify-content-between cursor-pointer"
          style={borderBottom}
        >
          <div className="d-flex align-items-center gap-3">
            <div>
              <div style={iconBox} className="">
                <img src="/campaign/speech-bubble.svg" alt="" />
              </div>
            </div>
            <div>
              <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">Widget Campaign</h5>
            </div>
          </div>
        </li>
        <li
          className="px-3 py-3 d-flex bg-titan-water-hover justify-content-between cursor-pointer"
          style={borderBottom}
        >
          <div className="d-flex align-items-center gap-3">
            <div>
              <div style={iconBox} className="">
                <img src="/campaign/whatsapp.svg" alt="" />
              </div>
            </div>
            <div>
              <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">WhatsApp Campaign</h5>
            </div>
          </div>
        </li>
        <li
          className="px-3 py-3 d-flex bg-titan-water-hover justify-content-between cursor-pointer"
          style={{ ...borderBottom, ...disabled }}
        >
          <div className="d-flex align-items-center gap-3">
            <div>
              <div style={iconBox} className="">
                <img src="/campaign/sms-notification.svg" alt="" />
              </div>
            </div>
            <div>
              <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">WhatsApp Campaign</h5>
            </div>
          </div>
        </li>
      </ul>
      <Link to="/campaigns" className="d-flex align-items-center gap-3 mt-4 ps-3">
        <div>
          <img src="/campaign/archive.svg" alt="" />
        </div>
        <div>
          <h4 className="fs-13px color-blue-active m-0">UnArchived Campaigns</h4>
        </div>
      </Link>
    </div>
  );
}

export default SidebarArchived;
