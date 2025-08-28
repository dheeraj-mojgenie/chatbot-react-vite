/* eslint-disable react/jsx-curly-newline */
import React from 'react';
import { Link } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';

function UserListRow({
  contactId = '',
  contactDisplayName,
  companyName,
  contactEmails,
  contactPhones,
  isSelected,
  setIsModalOpen,
  selectedContactIds,
  setSelectedContactIds,
  selectedPrimaryContactId,
  setSelectedPrimaryContactId,
  contactData,
}) {
  const handleCheckboxChange = (itemIds) => {
    if (selectedContactIds.includes(itemIds)) {
      setSelectedContactIds(selectedContactIds.filter((id) => id !== itemIds));
    } else {
      setSelectedContactIds([...selectedContactIds, itemIds]);
    }
  };

  const handlePrimaryNumberChange = (phoneId, event) => {
    event.stopPropagation();
    event.preventDefault();
    setSelectedPrimaryContactId(phoneId);
  };

  return (
    <div
      key={contactId}
      className="contact-table-row border-transparent shadow-6 rounded mb-2 d-flex justify-content-lg-between justify-content-between align-items-center align-items-md-center"
    >
      <div className="d-flex flex-column flex-md-row flex-grow-1 align-items-center">
        <div className="d-flex flex-row align-items-center gap-3 p-3 col-sm-4">
          <div
            role="button"
            className=" user-profile-icon bg-gray-blue d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded-circle fw-semibold"
            onClick={() => handleCheckboxChange(contactId)}
          >
            {isSelected ? (
              <img src="/assets/selected-img.svg" alt="" />
            ) : (
              <img src="/assets/tuner.svg" alt="" />
            )}
          </div>

          <div className="d-flex flex-column justify-content-start flex-grow-1">
            <Link
              to={`/comm-telephony/contact-user-profile/${contactId}`}
              className="text-primary fw-medium"
            >
              {contactDisplayName}
            </Link>
            <div>{companyName}</div>
          </div>
        </div>

        <div className="d-flex flex-column p-3 flex-grow-1 col-sm-1">
          <div>
            <a className="text-blue-active fw-normal" href="#/" onClick={(e) => e.preventDefault()}>
              {contactEmails?.length > 0 ? contactEmails[0].email : '_'}
            </a>
          </div>
        </div>
        <div className="d-flex flex-column p-3 flex-grow-1 col-sm-2">
          <div>
            <span className="text-secondary">
              {(() => {
                if (!contactPhones?.length) return '_';
                const primaryPhone = contactPhones.find(
                  (phone, index) =>
                    selectedPrimaryContactId === `${contactId}-phone-${phone.id || index}`
                );
                if (primaryPhone) {
                  return primaryPhone.phone;
                }
                return contactPhones[0].phone;
              })()}
            </span>
            <div className="d-inline-block">
              {contactPhones?.length > 1 && (
                <a
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  href="#/"
                  className="contact-table-count text-white bg-gray-blue px-1  py-1 fs-10px rounded ms-2 bg-blue-active-hover"
                  onClick={(e) => e.preventDefault()}
                >
                  {contactPhones.length}+{' '}
                </a>
              )}

              <ul className="dropdown-menu p-3" onClick={(e) => e.stopPropagation()}>
                <div className="d-flex justify-content-between gap-4">
                  <div className="fw-medium text-primary fs-12px">Numbers</div>
                  <div className="fw-medium text-primary fs-12px">Primary</div>
                </div>
                {contactPhones?.map((phone, index) => (
                  <div
                    key={phone.id || index}
                    className="d-flex justify-content-between mt-3 gap-4"
                  >
                    <div className="fw-medium text-secondary fs-12px">{phone.phone}</div>
                    <div className="fw-medium text-white fs-12px">
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={
                            selectedPrimaryContactId === `${contactId}-phone-${phone.id || index}`
                          }
                          onChange={(e) =>
                            handlePrimaryNumberChange(`${contactId}-phone-${phone.id || index}`, e)
                          }
                          className="chb"
                        />
                        <span className="slider num-check round" />
                      </label>
                    </div>
                  </div>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex flex-column flex-md-row align-items-center gap-3">
        <div className="d-flex align-items-center">
          <a href="#/" className="call-widget-button" onClick={(e) => e.preventDefault()}>
            <div
              data-tooltip-id="call-group-white"
              className="comm-group-btn  border-right rounded-start did-call-button-main-list"
            >
              <img src="/assets/call-group-white.svg" alt="" />
            </div>
            <Tooltip id="call-group-white" content="Call Group" place="top" />
          </a>

          <a href="#/" onClick={(e) => e.preventDefault()}>
            <div
              data-tooltip-id="web-call"
              className="comm-group-btn border-right  call-button-main-list"
            >
              <img src="/assets/forwaded-call-2.svg" alt="" />
            </div>
            <Tooltip id="web-call" content="Web Call" place="top" />
          </a>
          <a href="#/" onClick={(e) => e.preventDefault()}>
            <div data-tooltip-id="sms" className="comm-group-btn  rounded-end">
              <img src="/assets/call-group-sms-white.svg" alt="" />
            </div>
            <Tooltip id="sms" content="SMS" place="top" />
          </a>
        </div>

        <div className="ms-3 me-2  ms-auto">
          <div className="dropdown dropdown-dot">
            <a href="#/" data-bs-toggle="dropdown">
              <img src="/assets/vertical-dot.svg" alt="" />
            </a>
            <ul className="dropdown-menu dropdown-menu-group  p-3">
              <li>
                <Link
                  to={`/comm-telephony/contact-user-profile/${contactId}`}
                  className="dropdown-item py-3 px-4"
                >
                  <img className="me-2 " src="/assets/user-pic.svg" alt="" />
                  profile
                </Link>
              </li>
              <li>
                <a
                  href="#/"
                  className="dropdown-item py-3 px-4"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsModalOpen({
                      isVisible: true,
                      type: 'edit-contact',
                      id: contactId,
                      data: contactData,
                    });
                  }}
                >
                  <img className="me-2" src="/assets/download-icon.svg" alt="" />
                  Edit contact
                </a>
              </li>
              <button
                type="button"
                className="dropdown-item py-3 px-4"
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen({
                    isVisible: true,
                    type: 'delete-contact',
                    id: contactId,
                    title: contactDisplayName,
                  });
                }}
                disabled={selectedContactIds?.length > 0}
              >
                <img
                  className={`me-2 ${selectedContactIds?.length > 0 ? 'opacity-50' : ''}`}
                  src="/assets/delete.svg"
                  alt=""
                />
                Delete Contact
              </button>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserListRow;
