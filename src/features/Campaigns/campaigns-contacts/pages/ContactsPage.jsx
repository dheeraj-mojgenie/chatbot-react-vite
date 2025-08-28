import React from 'react';
import { Tooltip } from 'react-tooltip';

import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import PaginationWithCount from '../../../../common/components/pagination/PaginationWithCount';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import ContactItem from '../Components/ContactItem';

function ContactsPage({
  formik,
  searchTelephonyContactTerm,
  setSearchTelephonyContactTerm,
  setShowModal,
  selectedItemsForBulkSelection,
  activeContactListId,
  activeContactListName,
  paginatedTelephonyContacts,
  setIsAllSelected,
  handleBulkSelection,
  isSelectedAll,
  handlePaginationFunction,
  setActivePage,
  setShowPage,
  setDetailsId,
  setEditId,
}) {
  function areArraysEqualWithZeroTimeout(arr1, arr2) {
    if (arr1.length === 0 && arr2.length === 0) {
      return false;
    }
    return arr1.length === arr2.length;
  }
  return (
    <div className="bg-white shadow-1 rounded scroll-custom campaign-wrapper campaign-right-outer">
      <div className="col-12 col-sm-6 col-lg-8 mb-3">
        <div className="d-flex align-items-center gap-2">
          <div role="button" className="d-block d-lg-none">
            <a
              className="d-flex justify-content-center"
              href="#/"
              onMouseDown={(e) => {
                e.preventDefault();
                setShowPage(false);
              }}
            >
              <img src="/assets/left-arrow-black.svg" alt="" />
            </a>
          </div>
          <p className="text-primary fw-medium fs-15px mb-0">{activeContactListName}</p>
        </div>
      </div>
      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
        <div className="col-lg-4 col-sm-5 col-md-4 col-10">
          <SearchWithBorder
            placeholderText="Search by name or number"
            searchTerm={searchTelephonyContactTerm}
            onChange={(e) => {
              e.preventDefault();
              setSearchTelephonyContactTerm(e?.target?.value);
            }}
            clearBtn={() => {
              setSearchTelephonyContactTerm('');
            }}
          />
        </div>
        <div className="col-lg-6 col-sm-5 col-md-6 col-12 mt-4 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-between justify-content-md-end gap-3">
          <a
            href="#/"
            className="cloud-img"
            id="syncButton"
            onMouseDown={(e) => {
              e.preventDefault();
              setShowModal({
                isVisible: true,
                type: 'import-contacts-commvoice',
                flag: 'selected-option',
              });
            }}
            style={{ opacity: 0.5, pointerEvents: 'none' }}
          >
            <span
              data-tooltip-id="tooltip-import-Contacts"
              className="d-flex align-items-center justify-content-center h-6 w-6"
            >
              <img src="/assets/ArrowsLeftRight.svg" alt="" />
            </span>
            <Tooltip id="tooltip-import-Contacts" content="Import Contacts" place="top" />
          </a>
          <a
            href="#/"
            className="cloud-img"
            onMouseDown={(e) => {
              e.preventDefault();
              setShowModal({
                isVisible: true,
                type: 'upload-csv-file',
                flag: 'selected-option',
              });
            }}
          >
            <span
              data-tooltip-id="tooltip-upload-csv"
              className="d-flex align-items-center justify-content-center h-6 w-6"
            >
              <img src="/assets/file1.svg" alt="" />
            </span>
            <Tooltip id="tooltip-upload-csv" content="Upload CSV" place="top" />
          </a>
          <a
            className="btn bg-black fw-medium fs-13px text-white px-3 px-sm-2 px-lg-3 py-12px black-btn-mobile"
            href="#/"
            onMouseDown={(e) => {
              e.preventDefault();
              setActivePage('newContact');
            }}
          >
            Add Contact
          </a>
          <div className="dropdown">
            <a
              href="#/"
              data-bs-toggle="dropdown"
              onMouseDown={(e) => {
                e.preventDefault();
              }}
            >
              <span
                data-tooltip-id="tooltip-selected-options"
                className="export-btn d-flex align-items-center justify-content-center text-white h-6 w-6 rounded"
              >
                <img src="/assets/dot-menu-black.svg" alt="" />
              </span>
              <Tooltip id="tooltip-selected-options" content="Options" place="top" />
            </a>
            <ul className="dropdown-menu dropdown-menu dropdown-menu-start dropdown-menu-lg-end dropdown-menu-group p-1">
              <li className="caller-select">
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setShowModal({
                      isVisible: true,
                      type: 'export-all-contacts',
                      flag: 'selected-option',
                    });
                    formik.handleSubmit();
                  }}
                >
                  Export to CSV
                </a>
              </li>

              <li className="caller-select">
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setShowModal({
                      isVisible: true,
                      type: 'copy-selected-contacts',
                      flag: 'selected-option',
                      length: selectedItemsForBulkSelection?.length,
                    });
                    formik.setFieldValue('currentContactListId', activeContactListId);
                  }}
                >
                  Copy selected
                </a>
              </li>

              <li className="caller-select">
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setShowModal({
                      isVisible: true,
                      type: 'move-selected-contacts',
                      flag: 'selected-option',
                      length: selectedItemsForBulkSelection?.length,
                    });
                    formik.setFieldValue('currentContactListId', activeContactListId);
                  }}
                >
                  Move selected
                </a>
              </li>
              <li className="caller-select">
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setShowModal({
                      isVisible: true,
                      type: 'delete-selected-contact',
                      flag: 'selected-option',
                      length: selectedItemsForBulkSelection?.length,
                    });
                  }}
                >
                  Delete selected
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="table-responsive vendor-plans-table">
        <table className="table table-width-mobile mb-0">
          <thead>
            <tr className="contact-tr">
              <th scope="col">
                <div className="check-box">
                  <input
                    type="checkbox"
                    id="selectCaller"
                    checked={areArraysEqualWithZeroTimeout(
                      paginatedTelephonyContacts?.data || [],
                      selectedItemsForBulkSelection
                    )}
                    onChange={() => {}}
                  />
                  <label
                    className="text-primary mb-0"
                    htmlFor="selectCaller"
                    onMouseDown={() => {
                      setIsAllSelected(!isSelectedAll);
                    }}
                  >
                    Name
                  </label>
                </div>
              </th>
              <th scope="col">Number</th>
              <th scope="col">Company</th>
              <th scope="col">Email</th>
              <th scope="col"> </th>
            </tr>
          </thead>
          <tbody>
            {paginatedTelephonyContacts?.isLoading ? (
              <tr className="vendor-table campaign-contact-table">
                <td className="" />
                <td className="" />
                <td className="">
                  <SpinningLoader />
                </td>
                <td className="" />
                <td className="" />
              </tr>
            ) : null}

            {paginatedTelephonyContacts?.data?.length > 0 &&
              paginatedTelephonyContacts?.data?.map((contact, index) => (
                <ContactItem
                  contactId={contact?.id}
                  key={index}
                  formik={formik}
                  contactList={contact?.attributes}
                  includedList={paginatedTelephonyContacts}
                  setShowModal={setShowModal}
                  handleBulkSelection={handleBulkSelection}
                  selectedItemsForBulkSelection={selectedItemsForBulkSelection}
                  setActivePage={setActivePage}
                  setDetailsId={setDetailsId}
                  setEditId={setEditId}
                />
              ))}
          </tbody>
        </table>
      </div>
      {paginatedTelephonyContacts?.data?.length === 0 &&
        paginatedTelephonyContacts?.isLoading === false && <NoMatchingRecords />}

      {paginatedTelephonyContacts?.meta?.pagination?.total > 0 && (
        <PaginationWithCount
          handlePagination={handlePaginationFunction}
          currentPage={paginatedTelephonyContacts?.meta?.pagination?.current_page}
          totalPages={paginatedTelephonyContacts?.meta?.pagination?.total_pages}
          count={paginatedTelephonyContacts?.meta?.pagination?.per_page}
          recordCount={paginatedTelephonyContacts?.meta?.pagination?.count}
          totalCount={paginatedTelephonyContacts?.meta?.pagination?.total}
        />
      )}
    </div>
  );
}

export default ContactsPage;
