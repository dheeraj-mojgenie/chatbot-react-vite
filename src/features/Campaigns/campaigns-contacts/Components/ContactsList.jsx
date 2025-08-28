import React from 'react';

function ContactsList({ contact, formik, isActive, setShowModal, onClick }) {
  return (
    <div
      className={`hover-voice hover-voice-new d-flex align-items-center rounded p-2 px-3 gap-13px round ${
        isActive === contact?.id ? 'bg-input-gray' : ''
      } ${isActive === null && contact?.attributes?.is_default === true ? 'bg-input-gray' : ''} `}
      key={contact?.id}
    >
      <div className="d-flex flex-column ">
        <a
          href="#/"
          className="sms-list-campaign fs-13px mb-0  group-name contact-lists bg-transparent"
          onClick={(e) => {
            e.preventDefault();
            onClick(e);
          }}
        >
          {contact?.attributes?.name}
        </a>
      </div>
      <div className="ms-auto d-flex align-items-center">
        <div className="d-flex me-3 align-items-center justify-content-center text-for-contrast-blue fs-12px p-2 rounded-pill ">
          {contact?.attributes?.teleohony_contacts_count}
        </div>
        <div className={`dropdown ${contact?.attributes?.is_default === true ? 'invisible' : ''}`}>
          <a
            href="#/"
            className=""
            data-bs-toggle="dropdown"
            aria-expanded="false"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <img src="/assets/vertical-dot.svg" alt="" />
          </a>
          <ul className="dropdown-menu dropdown-menu-group contact-list-sidebar-dropdown drop-voice  p-3">
            <li>
              <p
                className="mb-0 dropdown-item py-2 px-2"
                onClick={() => {
                  setShowModal({
                    isVisible: true,
                    type: ' update-contact-list',
                    flag: 'contact-list',
                    id: contact?.id,
                  });
                  formik.setFieldValue('updateContactListName', contact?.attributes?.name);
                }}
              >
                Rename list
              </p>
            </li>
            <li>
              <p
                className="mb-0 dropdown-item py-2 px-2"
                onClick={() => {
                  setShowModal({
                    isVisible: true,
                    type: 'duplicate-contact-list',
                    flag: 'contact-list',
                    id: contact?.id,
                  });
                  formik.handleSubmit();
                }}
              >
                Duplicate list
              </p>
            </li>

            <li>
              <p
                className="mb-0 dropdown-item py-2 px-2"
                onClick={() => {
                  setShowModal({
                    isVisible: true,
                    type: 'delete-contact-list',
                    flag: 'contact-list',
                    id: contact?.id,
                    title: contact?.attributes?.name,
                  });
                }}
              >
                Delete list
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ContactsList;
