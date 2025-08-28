/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable indent */
/* eslint-disable react/jsx-indent */
import React, { useState, useMemo } from 'react';
import NameSphere from './NameSphere';
import '../../../styles/scss/pages/analytics-dashboard/email-export.scss';
import { getCharacterAvatar, hashCodeToColor } from '../../../common/helpers/utils';

function ExportEmailModal({
  show = false,
  selectedUsers = [],
  users = [],
  handleSelectedUSer,
  handleRemoveSelectedUSer,
  handleEmailReport,
  handleClose,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    if (!searchTerm?.trim()) {
      return users;
    }
    return users.filter(
      (user) =>
        (user.name?.toLowerCase() || '')?.includes(searchTerm?.toLowerCase()) ||
        (user.email?.toLowerCase() || '')?.includes(searchTerm?.toLowerCase())
    );
  }, [users, searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setIsDropdownOpen(true);
  };

  const handleUserSelect = (user) => {
    handleSelectedUSer(user);
    setSearchTerm('');
    setIsDropdownOpen(false);
  };

  const handleInputFocus = () => {
    setIsDropdownOpen(true);
  };

  const handleInputBlur = () => {
    setTimeout(() => {
      setIsDropdownOpen(false);
    }, 200);
  };

  if (show) {
    return (
      <>
        <div
          className="modal fade export__email__popup show"
          id="export__email__modal"
          tabIndex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog shadow" style={{ maxWidth: '531px ' }}>
            <div className="modal-content border-0">
              <div className="modal-body p-30px">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h4 className="fs-16px fw-500 text-primary m-0">Email Report</h4>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={handleClose}
                  />
                </div>
                <p className="fs-13px m-0 mb-3">
                  Report: <strong>Call Volume Analysis</strong>
                </p>

                <div className="dropdown">
                  <input
                    className="form-control bg-white text-secondary email__modal__input show"
                    type="text"
                    id="dropdownMenuButton1"
                    placeholder="Search Email"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                  <ul
                    className={`dropdown-menu w-100 p-2 ${
                      isDropdownOpen && (searchTerm || filteredUsers?.length > 0) ? 'show' : ''
                    }`}
                    aria-labelledby="dropdownMenuButton1"
                  >
                    {filteredUsers?.length > 0
                      ? filteredUsers?.map((e, index) => (
                          <li
                            className="mb-2 cursor-pointer"
                            key={index}
                            onClick={() => handleUserSelect(e)}
                          >
                            <div className="dropdown-item d-flex align-items-center gap-3">
                              <NameSphere
                                initial={getCharacterAvatar(e.name)}
                                color={hashCodeToColor(e.name)}
                              />
                              <p className="m-0 fs-13px">
                                {e.name}({e.email})
                              </p>
                            </div>
                          </li>
                        ))
                      : searchTerm && (
                          <li className="mb-2">
                            <div className="dropdown-item text-muted fs-13px">
                              No users found matching &quot;{searchTerm}&quot;
                            </div>
                          </li>
                        )}
                  </ul>
                </div>
                <ul className="selected__email__wrap d-flex flex-wrap gap-2 mt-3">
                  {selectedUsers.map((e, index) => (
                    <li
                      className="d-flex align-items-center gap-3 justify-content-between px-2 py-1 fs-12px rounded cursor-pointer"
                      key={index}
                    >
                      <span>{e.email}</span>
                      <img
                        src="/analytics__images/lable__close.svg"
                        alt=""
                        onClick={() => {
                          handleRemoveSelectedUSer(e.id);
                        }}
                      />
                    </li>
                  ))}
                </ul>
                <p className="fs-12px mt-3 mb-0">
                  On clicking send all the emails will get the report in pdf format.
                </p>
                <div className="d-flex gap-3 align-items-center mt-4 button__mobile__same__outer">
                  <button
                    type="button"
                    className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                    id="email__report__toast"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={handleEmailReport}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={handleClose}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop fade show" />
      </>
    );
  }
  return null;
}

export default ExportEmailModal;
