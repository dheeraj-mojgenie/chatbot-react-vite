import React from 'react';
import { Tooltip } from 'react-tooltip';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';

function CompanyContactHeader({
  contactListData,
  searchTerm,
  setSearchTerm,
  selectedAllContacts,
  setSelectedAllContacts,
  setIsModalOpen,
  selectedContactIds,
  handleExportToCSV,
}) {
  return (
    <div className="response-search">
      <div className="d-flex align-items-center">
        <div className="pe-3">
          <p className="text-primary fw-medium fs-14px mb-0 ">Contacts</p>
        </div>
        <div>
          <p className="text-primary fs-12px mb-0 ms-4 ms-lg-0">
            <span className="fw-medium">{contactListData?.meta?.pagination?.total}</span> Contacts
            available
          </p>
        </div>
      </div>
      <div className="row align-items-center mt-4 mb-4">
        <div className="col-lg-3 col-sm-5">
          <div>
            <SearchWithBorder
              placeholderText="Search by name,number"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              clearBtn={() => setSearchTerm('')}
            />
          </div>
        </div>

        <div className="col-lg-4 col-sm-4">
          <div className="check-box mt-3 mt-lg-0 mt-sm-0">
            <input
              type="checkbox"
              id="selectAll"
              onChange={(e) => setSelectedAllContacts(e.target.checked)}
              checked={selectedAllContacts}
            />
            <label className="text-primary select-deselect mb-0" htmlFor="selectAll">
              Select/deselect all
            </label>
          </div>
        </div>
        <div className="col-lg-5 col-sm-3">
          <div className=" d-flex align-items-center gap-2 float-start float-lg-end mt-3 mt-lg-0 mt-sm-0">
            <a
              href="/#"
              onClick={(e) => {
                e.preventDefault();
                setIsModalOpen({
                  isVisible: true,
                  type: 'add-contact',
                });
              }}
            >
              <span
                role="button"
                data-tooltip-id="add-contact"
                className="bg-black d-flex align-items-center justify-content-center text-white h-5 w-5 rounded"
              >
                <img src="/assets/add-white-icon.svg" alt="# " />
              </span>
              <Tooltip id="add-contact" content="Add Contact" place="top" />
            </a>
            <a
              href="/#"
              onClick={(e) => {
                e.preventDefault();
                setIsModalOpen({ isVisible: true, type: 'import-contacts' });
              }}
            >
              <span
                role="button"
                data-tooltip-id="import-contacts"
                className="bg-black d-flex align-items-center justify-content-center text-white h-5 w-5 rounded"
              >
                <img src="/assets/import-white.svg" alt="# " />
              </span>
              <Tooltip id="import-contacts" content="Import Contacts" place="top" />
            </a>
            <a
              href="/#"
              onClick={(e) => {
                e.preventDefault();
                handleExportToCSV();
              }}
            >
              <span
                role="button"
                data-tooltip-id="export-to-excel"
                className="bg-black d-flex align-items-center justify-content-center text-white h-5 w-5 rounded"
              >
                <img src="/assets/export-white.svg" alt="# " />
              </span>
              <Tooltip id="export-to-excel" content="Export to Excel (xlsx)" place="top" />
            </a>
            <div className="dropdown" onClick={(e) => e.preventDefault()}>
              <div data-bs-toggle="dropdown" role="button">
                <span
                  role="button"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-title="Options"
                  className="bg-black d-flex align-items-center justify-content-center text-white h-5 w-5 rounded"
                >
                  <img src="/assets/dot-menu-white.svg" alt="# " />
                </span>
              </div>
              <ul className="dropdown-menu dropdown-menu dropdown-menu-start dropdown-menu-lg-end dropdown-menu-group p-3">
                <li className="enable-delete">
                  <button
                    type="button"
                    className="dropdown-item py-3 px-4"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsModalOpen({
                        isVisible: true,
                        type: 'delete-contact',
                        selectedId: selectedContactIds,
                      });
                    }}
                    disabled={selectedContactIds.length === 0}
                  >
                    <img className="me-2" src="/assets/delete.svg" alt="" />
                    Delete Contacts
                  </button>
                </li>
                <li>
                  <a
                    href="/#"
                    className="dropdown-item py-3 px-4"
                    onClick={(e) => e.preventDefault()}
                  >
                    <img className="me-2" src="/assets/sms-send.svg" alt="" />
                    Send SMS <br />
                    <span className="ps-4 text-secondary fs-10px">
                      (Max: {selectedContactIds.length} contacts)
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyContactHeader;
