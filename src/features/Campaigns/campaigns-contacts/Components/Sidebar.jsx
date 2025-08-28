import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import ContactsList from './ContactsList';
import getNameById from './common/GetNameById';

function Sidebar({
  formik,
  setShowModal,
  searchContactListTerm,
  setSearchContactListTerm,
  contactList,
  setActivePage,
  setActiveContactListName,
  setActiveContactListId,
  setSelectedItemsForBulkSelection,
  setShowPage,
  activeContactListId,
}) {
  useEffect(() => {
    const activeContactListName =
      getNameById(activeContactListId, contactList?.data) || 'Default list';
    setActiveContactListName(activeContactListName);
  }, [activeContactListId, contactList]);

  const handleContactListClick = ({ id }) => {
    setActivePage('contacts');
    setActiveContactListId(id);
    setSelectedItemsForBulkSelection([]);
    setShowPage(true);
  };

  return (
    <div className="campaign-wrapper scroll-custom campaign-wrapper-left">
      <div className="d-flex align-items-center">
        <div className="text-primary fw-medium fs-15px d-flex gap-2">
          <Link to="/campaigns" className="d-flex justify-content-center d-block d-lg-none">
            <img src="/assets/left-arrow-black.svg" alt="" />
          </Link>
          Contacts
        </div>
        <div className="ms-auto">
          <div
            onClick={() => {
              setShowModal({
                isVisible: true,
                type: 'create-contact-list',
                flag: 'contact-list',
              });
            }}
          >
            <a
              href="#/"
              data-tooltip-id="tooltip-addcontact-list"
              className="d-flex gap-2 fs-13px align-items-center"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <img src="/assets/addplus.svg" alt="#" /> New list
            </a>
            <Tooltip id="tooltip-addcontact-list" content="Add contact list" place="top" />
          </div>
        </div>
      </div>
      <div id="category-wrap" className="d-flex mb-2">
        <div className="rounded mt-3 w-100">
          <SearchWithBorder
            placeholderText="Search list"
            searchTerm={searchContactListTerm}
            onChange={(e) => {
              e.preventDefault();
              setSearchContactListTerm(e?.target?.value);
            }}
            clearBtn={() => setSearchContactListTerm('')}
          />
        </div>
      </div>

      {contactList?.isLoading ? (
        <div className="d-flex align-items-center justify-content-center mt-3">
          <SpinningLoader />
        </div>
      ) : null}
      {contactList?.data?.length > 0 &&
        contactList?.data?.map((contact, index) => (
          <ContactsList
            key={index}
            contact={contact}
            formik={formik}
            isActive={activeContactListId}
            setShowModal={setShowModal}
            onClick={() => handleContactListClick(contact)}
          />
        ))}
      {contactList?.data?.length === 0 && contactList?.isLoading === false && <NoMatchingRecords />}
    </div>
  );
}

export default Sidebar;
