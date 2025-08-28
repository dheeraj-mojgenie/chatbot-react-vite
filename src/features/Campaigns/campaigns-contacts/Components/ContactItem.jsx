import React, { useEffect, useState } from 'react';
import normalize from 'json-api-normalizer';
import { Tooltip } from 'react-tooltip';

function ContactItem({
  contactId,
  setShowModal,
  includedList,
  contactList,
  handleBulkSelection,
  selectedItemsForBulkSelection,
  onClick,
  formik,
  setActivePage,
  setDetailsId,
  setEditId,
}) {
  const [includedData, setIncludedData] = useState({});
  const [findIcon, setFindIcon] = useState({});

  useEffect(() => {
    if (includedList) {
      const normalizedResult = normalize(includedList);
      const contact = normalizedResult?.telephonyContacts?.[contactId];
      if (contact) {
        const emailId = contact.relationships?.emails?.data[0]?.id;
        const phoneId = contact.relationships?.phones?.data[0]?.id;
        setIncludedData({
          emailAttributes: normalizedResult?.emails?.[emailId]?.attributes,
          phoneAttributes: normalizedResult?.phones?.[phoneId]?.attributes,
        });
      }
    }
  }, [contactId, includedList]);

  const alphabetColors = [
    { letter: 'A', color: 'hsl(0, 70%, 30%)' },
    { letter: 'B', color: 'hsl(30, 70%, 30%)' },
    { letter: 'C', color: 'hsl(60, 70%, 30%)' },
    { letter: 'D', color: 'hsl(90, 70%, 30%)' },
    { letter: 'E', color: 'hsl(120, 70%, 30%)' },
    { letter: 'F', color: 'hsl(150, 70%, 30%)' },
    { letter: 'G', color: 'hsl(180, 70%, 30%)' },
    { letter: 'H', color: 'hsl(210, 70%, 30%)' },
    { letter: 'I', color: 'hsl(240, 70%, 30%)' },
    { letter: 'J', color: 'hsl(270, 70%, 30%)' },
    { letter: 'K', color: 'hsl(300, 70%, 30%)' },
    { letter: 'L', color: 'hsl(330, 70%, 30%)' },
    { letter: 'M', color: 'hsl(0, 0%, 50%)' },
    { letter: 'N', color: 'hsl(0, 0%, 75%)' },
    { letter: 'O', color: 'hsl(0, 0%, 40%)' },
    { letter: 'P', color: 'hsl(0, 0%, 10%)' },
    { letter: 'Q', color: 'hsl(0, 70%, 50%)' },
    { letter: 'R', color: 'hsl(30, 70%, 60%)' },
    { letter: 'S', color: 'hsl(60, 70%, 60%)' },
    { letter: 'T', color: 'hsl(90, 70%, 60%)' },
    { letter: 'U', color: 'hsl(120, 70%, 60%)' },
    { letter: 'V', color: 'hsl(150, 70%, 60%)' },
    { letter: 'W', color: 'hsl(180, 70%, 60%)' },
    { letter: 'X', color: 'hsl(210, 70%, 60%)' },
    { letter: 'Y', color: 'hsl(240, 70%, 60%)' },
    { letter: 'Z', color: 'hsl(270, 70%, 60%)' },
  ];

  useEffect(() => {
    const firstLetter = contactList.first_name.toUpperCase().charAt(0);
    const foundLetter = alphabetColors?.find((item) => item.letter === firstLetter);
    const randomColor = `hsl(${Math.floor(Math.random() * 360)}, ${Math.floor(
      Math.random() * 100
    )}%, ${Math.floor(Math.random() * 70) + 20}%)`;
    const defaultColor = { letter: firstLetter, color: randomColor };
    setFindIcon(foundLetter || defaultColor);
  }, [contactList?.first_name]);

  return (
    <tr className="vendor-table campaign-contact-table" key={contactId} onClick={onClick}>
      <td className="d-flex align-items-center">
        <div className="check-box">
          <input
            className="caller-checkbox itemCheckbox"
            type="checkbox"
            id={contactList?.contact_list_id}
            checked={selectedItemsForBulkSelection?.some(
              (group) => parseInt(group?.id, 10) === parseInt(contactId, 10)
            )}
            onChange={() => {}}
          />
          <label
            className="text-primary mb-0 fw-normal"
            htmlFor={contactList?.contact_list_id}
            onClick={() => {
              handleBulkSelection({
                type: 'telephony_vendor_caller',
                id: parseInt(contactId, 10),
              });
            }}
          />
        </div>
        <a
          href="#/"
          className="text-primary"
          onClick={(e) => {
            e.preventDefault();
            setActivePage('contactDetails');
            setDetailsId(contactId);
            setShowModal({
              isVisible: true,
              type: 'contact-details',
              id: contactId,
            });
          }}
        >
          <span className="d-flex gap-2 align-items-center">
            <span
              className=" profile-letter text-white justify-content-center rounded-circle d-flex align-items-center w-2 h-2 fs-12px"
              style={{ backgroundColor: `${findIcon?.color}` }}
            >
              {findIcon?.letter}
            </span>{' '}
            {`${contactList?.first_name || ''} ${contactList?.last_name || ''}`}{' '}
          </span>
        </a>
      </td>

      <td>
        <div className="d-flex gap-3">
          <p className="mb-0 text-primary number-mob">
            {includedData?.phoneAttributes?.phoneCountryId
              ? `+${includedData?.phoneAttributes?.phoneCountryId}`
              : '_'}{' '}
            {includedData?.phoneAttributes?.phone ? includedData?.phoneAttributes?.phone : '_'}
          </p>
        </div>
      </td>
      <td>
        <div className="d-flex gap-3">
          <p className="mb-0">{contactList?.company_name}</p>
        </div>
      </td>
      <td>
        <div className="d-flex gap-3">
          <p className="mb-0 text-blue-active">{includedData?.emailAttributes?.email}</p>
        </div>
      </td>

      <td className="action-icons">
        <div className="dropdown">
          <a
            href="#/"
            data-bs-toggle="dropdown"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <span data-tooltip-id="tooltip-contact-options" className="">
              <img src="/assets/vertical-dot.svg" alt="# " />
            </span>
            <Tooltip id="tooltip-contact-options" content="Options" place="top" />
          </a>
          <ul className="dropdown-menu dropdown-menu dropdown-menu-start dropdown-menu-lg-end dropdown-menu-group p-1">
            <li className="caller-select">
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('editContact');
                  setEditId(contactId);
                  setShowModal({
                    isVisible: true,
                    type: 'edit-contact',
                    id: contactId,
                  });
                }}
              >
                Edit
              </a>
            </li>

            <li className="caller-select">
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal({
                    isVisible: true,
                    type: 'move-telephony-contact',
                    flag: 'telephony-contact',
                    id: contactId,
                    name: contactList?.first_name,
                  });
                  formik.setFieldValue('currentContactListId', contactList?.contact_list_id);
                }}
              >
                Move to list
              </a>
            </li>
            <li className="caller-select">
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal({
                    isVisible: true,
                    type: 'copy-telephony-contact',
                    flag: 'telephony-contact',
                    id: contactId,
                    name: contactList?.first_name,
                  });
                  formik.setFieldValue('currentContactListId', contactList?.contact_list_id);
                }}
              >
                Copy to list
              </a>
            </li>

            <li className="caller-select">
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal({
                    isVisible: true,
                    type: 'delete-telephony-contact',
                    flag: 'telephony-contact',
                    id: contactId,
                    name: contactList?.first_name,
                  });
                }}
              >
                Delete
              </a>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default ContactItem;
