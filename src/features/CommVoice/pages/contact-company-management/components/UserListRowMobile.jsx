/* eslint-disable react/jsx-curly-newline */
import React from 'react';
import { Link } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';

function UserListRowMobile({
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
    <div key={contactId} className="contact-table-row shadow-deep rounded mb-3 p-3">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex gap-3 align-items-center">
          <div
            role="button"
            className="flex-grow-1 user-profile-icon bg-gray-blue d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded-circle fw-semibold"
            onClick={() => handleCheckboxChange(contactId)}
          >
            {isSelected ? (
              <img src="/assets/selected-img.svg" alt="" />
            ) : (
              <img src="/assets/tuner.svg" alt="" />
            )}
          </div>
          <div className="d-flex flex-column">
            <Link
              to={`/comm-telephony/contact-user-profile/${contactId}`}
              className="text-primary fw-medium"
            >
              {contactDisplayName}
            </Link>
            <div>{companyName}</div>
          </div>
        </div>
        <div className="ms-auto">
          <div className="dropdown dropdown-dot">
            <a href="#/" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}>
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
                  to="#/"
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
              <a
                href="#/"
                className="dropdown-item py-3 px-4"
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen({ isVisible: true, type: 'delete-contact', id: contactId });
                }}
              >
                <img className="me-2" src="/assets/delete.svg" alt="" />
                Delete Contact
              </a>
            </ul>
          </div>
        </div>
      </div>

      <div className="d-flex flex-wrap flex-grow-1 justify-content-between align-items-center mt-2">
        <div>
          <a className="text-blue-active fw-normal" href="#/">
            {contactEmails?.length > 0 ? contactEmails[0].email : '_'}
          </a>
        </div>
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
                <div key={phone.id || index} className="d-flex justify-content-between mt-3 gap-4">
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

      <div className="d-flex justify-content-center mt-3">
        <div className="d-flex align-items-center">
          <a href="#/" onClick={(e) => e.preventDefault()}>
            <div
              className="comm-group-btn  border-right rounded-start call-button-main-list"
              data-tooltip-id="call-group-white"
            >
              <img src="/assets/call-group-white.svg" alt="" />
            </div>
            <Tooltip id="call-group-white" content="Call Group" place="top" />
          </a>

          <a href="#/" onClick={(e) => e.preventDefault()}>
            <div
              className="comm-group-btn border-right  call-button-main-list"
              data-tooltip-id="web-call"
            >
              <img src="/assets/forwaded-call-2.svg" alt="" />
            </div>
            <Tooltip id="web-call" content="Web Call" place="top" />
          </a>
          <a href="#/" onClick={(e) => e.preventDefault()}>
            <div className="comm-group-btn  rounded-end" data-tooltip-id="sms">
              <img src="/assets/call-group-sms-white.svg" alt="" />
            </div>
            <Tooltip id="sms" content="SMS" place="top" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default UserListRowMobile;
