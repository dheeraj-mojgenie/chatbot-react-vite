import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Sidebar({ active, filterKey, setFilterKey, setShow }) {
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

  const navigate = useNavigate();

  return (
    <div className="p-4 rounded shadow-1 bg-white scroll-custom campaigns-sidebar-custom-width h-100">
      <h4 className="fs-15px fw-500 mb-4 d-flex align-items-center gap-2">
        <div
          className="bg-dark-gray-color left-widget d-none d-lg-block"
          onClick={(e) => {
            e.preventDefault();
            navigate('/settings');
          }}
        >
          <a
            href="/comm-voice-admin/"
            className="d-flex justify-content-center"
            onClick={(e) => e.preventDefault()}
          >
            <img src="/assets/leftback.svg" alt="" />
          </a>
        </div>
        {/* <Link to="/settings" className="d-block d-lg-none">
          <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
        </Link>{' '} */}
        Campaign
      </h4>
      <ul className="pb-4">
        {active === '1' && (
          <li className="active bg-titan-water rounded position-relative">
            <div className="px-3 py-4 d-flex justify-content-between cursor-pointer">
              <div className="d-flex align-items-center gap-3">
                <div>
                  <div style={iconBox} className="call-color">
                    <img src="/assets/call-chat-1.svg" alt="" />
                  </div>
                </div>
                <div>
                  <h5 className="fs-13px fw-500 mt-0 mb-1 color-blue-active">Call Campaign</h5>
                  <p className="fs-12px fw-normal text-secondary m-0">Campaign by random calls</p>
                </div>
              </div>
              <span
                className="rounded-circle bg-blue-active"
                style={{
                  width: '7px',
                  height: '7px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  position: 'absolute',
                  right: '10px',
                }}
              />
            </div>
            <div>
              <ul className="pb-3" style={{ paddingLeft: '59px' }}>
                <li className="mb-1">
                  <a
                    href="#/"
                    className={`voiceblast-link ${
                      filterKey === 'voice-blast' ? 'color-blue-active' : 'text-secondary'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setFilterKey('voice-blast');
                      setShow({ isVisible: true });
                    }}
                  >
                    Voice Blast
                  </a>
                </li>
                <li>
                  <a
                    href="#/"
                    className={`text-secondary predictivetext-link ${
                      filterKey === 'predictive-dialing' ? 'color-blue-active' : 'text-secondary'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setFilterKey('predictive-dialing');
                      setShow({ isVisible: true });
                    }}
                  >
                    Predictive Dialing
                  </a>
                </li>
              </ul>
            </div>
          </li>
        )}
        {active === '2' && (
          <li className="active bg-titan-water rounded position-relative">
            <div className="px-3 py-3 d-flex justify-content-between cursor-pointer">
              <div className="d-flex align-items-center gap-3">
                <div>
                  <div style={iconBox} className="call-color">
                    <img src="/campaign/call-chat-1.svg" alt="" />
                  </div>
                </div>
                <div>
                  <h5 className="fs-13px fw-500 mt-0 mb-1  color-blue-active">Call Campaign</h5>
                  <p className="fs-12px fw-normal text-secondary m-0">Campaign by random calls</p>
                </div>
              </div>
              <span
                className="rounded-circle bg-blue-active"
                style={{
                  width: '7px',
                  height: '7px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  position: 'absolute',
                  right: '10px',
                }}
              />
            </div>
            <div>
              <ul className="pb-3" style={{ paddingLeft: '59px' }}>
                <li className="mb-1">
                  <a
                    href="#/"
                    className={`text-secondary ${
                      filterKey === 'voice-blast' ? '' : 'text-secondary'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setFilterKey('voice-blast');
                    }}
                  >
                    Voice Blast
                  </a>
                </li>
                <li>
                  <a
                    href="#/"
                    className={`text-secondary predictivetext-link ${
                      filterKey === 'predictive-dialing' ? '' : 'text-secondary'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setFilterKey('predictive-dialing');
                    }}
                  >
                    Predictive Dialing
                  </a>
                </li>
              </ul>
            </div>
          </li>
        )}

        {active !== '1' && (
          <li className="border-bottom">
            <div className="px-3 py-3 d-flex justify-content-between cursor-pointer">
              <div className="d-flex align-items-center gap-3">
                <div>
                  <div style={iconBox} className="call-color">
                    <img src="/campaign/call-chat-1.svg" alt="" />
                  </div>
                </div>
                <div>
                  <h5 className="fs-13px fw-500 mt-0 mb-1">Call Campaign</h5>
                  <p className="fs-12px fw-normal text-secondary m-0">Campaign by random calls</p>
                </div>
              </div>
            </div>
            <div>
              <ul className="pb-3" style={{ paddingLeft: '59px' }}>
                <li className="mb-1">
                  <a
                    href="#/"
                    className={`voiceblast-link ${
                      filterKey === 'voice-blast' ? 'color-blue-active' : 'text-secondary'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setFilterKey('voice-blast');
                    }}
                  >
                    Voice Blast
                  </a>
                </li>
                <li>
                  <a
                    href="#/"
                    className={`text-secondary predictivetext-link ${
                      filterKey === 'predictive-dialing' ? 'color-blue-active' : 'text-secondary'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setFilterKey('predictive-dialing');
                    }}
                  >
                    Predictive Dialing
                  </a>
                </li>
              </ul>
            </div>
          </li>
        )}

        {active === '3' && (
          <li
            className="px-3 py-3 d-flex bg-titan-water bg-titan-water-hover justify-content-between cursor-pointer position-relative"
            style={borderBottom}
          >
            <div className="d-flex align-items-center gap-3">
              <div>
                <div style={iconBox} className="sms-color">
                  <img src="/campaign/message-notif.svg" alt="" />
                </div>
              </div>
              <div>
                <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">SMS Campaign</h5>
                <p className="fs-12px fw-normal text-secondary m-0">Campaign via SMS</p>
              </div>
            </div>
            <span
              className="rounded-circle bg-blue-active"
              style={{
                width: '7px',
                height: '7px',
                top: '50%',
                transform: 'translateY(-50%)',
                position: 'absolute',
                right: '10px',
              }}
            />
          </li>
        )}

        <li
          className="px-3 py-3 d-flex bg-titan-water-hover justify-content-between cursor-pointer"
          style={{ ...borderBottom, ...disabled }}
        >
          <div className="d-flex align-items-center gap-3">
            <div>
              <div style={iconBox} className="speech-bubble">
                <img src="/campaign/speech-bubble.svg" alt="" />
              </div>
            </div>
            <div>
              <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">Widget Campaign</h5>
              <p className="fs-12px fw-normal text-secondary m-0">Campaign via live widget</p>
            </div>
          </div>
        </li>
        <li
          className="px-3 py-3 d-flex bg-titan-water-hover justify-content-between cursor-pointer"
          style={{ ...borderBottom, ...disabled }}
        >
          <div className="d-flex align-items-center gap-3">
            <div>
              <div style={iconBox} className="whatsapp-bubble">
                <img src="/campaign/whatsapp.svg" alt="" />
              </div>
            </div>
            <div>
              <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">WhatsApp Campaign</h5>
              <p className="fs-12px fw-normal text-secondary m-0">Campaign via WhatsApp</p>
            </div>
          </div>
        </li>
        <li
          className="px-3 py-3 d-flex bg-titan-water-hover justify-content-between cursor-pointer"
          style={{ ...borderBottom, ...disabled }}
        >
          <div className="d-flex align-items-center gap-3">
            <div>
              <div style={iconBox} className="smsNotif-bubble">
                <img src="/campaign/sms-notification.svg" alt="" />
              </div>
            </div>
            <div>
              <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">WhatsApp Campaign</h5>
              <p className="fs-12px fw-normal text-secondary m-0">Campaign via WhatsApp</p>
            </div>
          </div>
        </li>
        <li
          className="px-3 py-3 d-flex bg-titan-water-hover justify-content-between cursor-pointer"
          style={borderBottom}
        >
          <Link to="/campaigns/campaigns-contacts/" className="d-flex align-items-center gap-3">
            <div>
              <div style={iconBox} className="whatsapp-bubble">
                <img
                  src="/assets/connect-agent.svg"
                  alt=""
                  style={{ width: '1.5rem', height: '1.5rem' }}
                />
              </div>
            </div>
            <div>
              <h5 className="fs-13px fw-500 text-primary mt-0 mb-1">Campaign Contacts</h5>
              <p className="fs-12px fw-normal text-secondary m-0">Campaign by random calls</p>
            </div>
          </Link>
        </li>
      </ul>
      <Link
        to="voice-blast/archived-campaigns"
        className="d-flex align-items-center gap-3 ps-3 archived-campain-sidebar-menu"
      >
        <div>
          <img src="/campaign/archive.svg" alt="" />
        </div>
        <div>
          <h4 className="fs-13px color-blue-active m-0">Archived Campaigns</h4>
        </div>
      </Link>
    </div>
  );
}

export default Sidebar;
