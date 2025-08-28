import React from 'react';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';

function AgentsHeader() {
  return (
    <div className="response-search">
      <div className="d-flex align-items-center">
        <div className="pe-3">
          <p className="text-primary fw-medium fs-14px mb-0">All agents</p>
        </div>
        <div>
          <p className="text-primary fs-12px mb-0 ms-4 ms-lg-0">
            <span className="fw-medium">52</span> Agents available
          </p>
        </div>
      </div>
      <div className="row align-items-center mt-3 mb-3 justify-content-between">
        <div className="col-lg-3 col-sm-12 mb-3 mb-lg-0">
          <div>
            <SearchWithBorder
              placeholderText="Search agent"
              value=""
              onChange={() => {}}
              clearBtn={() => {}}
            />
          </div>
        </div>

        <div className="col-lg-2 col-sm-4 col-5 mt-2 mt-lg-0 ms-1 ms-sm-0">
          <div id="roleSelection" className="filter-wrap">
            <a
              href="#/"
              className="filter-btn p-10px fw-medium rounded-3 border role-selection"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Filter
              <img className="ps-3" src="/assets/black-filter.svg" alt="" />
            </a>

            <ul className="dropdown-menu p-4">
              <div className="d-flex flex-column">
                <p className="mb-0 d-flex">Role</p>
                <select
                  className="form-select select w-auto form-select-custom role bg-transparent text-black"
                  aria-label="Default select example"
                >
                  <option selected>All roles</option>
                  <option value="1">Organization admin</option>
                  <option value="2">Product admin</option>
                  <option value="3">Agent</option>
                  <option value="4">Supervisor</option>
                </select>
              </div>
              <div className="d-flex flex-column mt-3 filter-title">
                <p className="mb-0 d-flex">Status:</p>
                <select
                  className="form-select select w-auto form-select-custom role bg-transparent text-black"
                  aria-label="Default select example"
                >
                  <option selected>Both</option>
                  <option value="1">Active</option>
                  <option value="2">Inactive</option>
                </select>

                <div className="setting-buttons d-flex align-items-end mt-4">
                  <button
                    id="applyBtn"
                    type="button"
                    className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                  >
                    Apply
                  </button>
                  <a
                    href="#/"
                    role="button"
                    id="roleCancel"
                    className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                  >
                    Clear
                  </a>
                </div>
              </div>
            </ul>
          </div>
          <div id="selectedRole" className="d-none">
            <a
              href="#/"
              className="p-10px rounded text-blue-active border border-blue-active position-relative"
            >
              <span className="position-absolute top-0 start-100 translate-middle p-5px bg-blue-active border border-light rounded-circle">
                <span className="visually-hidden">New alerts</span>
              </span>
              <span className="filter-text">Filter</span>
              <img id="clearFilter" className="ps-0 ps-md-4" src="/assets/close-blue.svg" alt="" />
            </a>
          </div>
        </div>

        <div className="col-lg-5 col-sm-4 col-7">
          <div className="check-box mt-3 mt-lg-0 mt-sm-0">
            <input type="checkbox" id="selectAll" />
            <label className="text-primary select-deselect mb-0" htmlFor="selectAll">
              Select/deselect all
            </label>
          </div>
        </div>
        <div className="col-lg-2 col-sm-4 col-5 plus-btns">
          <div className="d-flex align-items-center gap-2 float-start float-sm-end mt-3 mt-sm-0">
            <a href="/comm-telephony/add-an-agent/">
              <span
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                data-bs-title="Add an agent"
                className="bg-black d-flex align-items-center justify-content-center text-white h-5 w-5 rounded"
              >
                <img src="/assets/add-white-icon.svg" alt="# " />
              </span>
            </a>

            <div className="dropdown">
              <a href="#/" data-bs-toggle="dropdown">
                <span
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-title="Actions"
                  className="bg-black d-flex align-items-center justify-content-center text-white h-5 w-5 rounded"
                >
                  <img src="/assets/dot-menu-white.svg" alt="# " />
                </span>
                <ul className="dropdown-menu dropdown-menu dropdown-menu-start dropdown-menu-lg-end dropdown-menu-group p-3">
                  <li className="dropdown-item-hide">
                    <a
                      href="#/"
                      className="dropdown-item py-3 px-4"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#offcanvasEditDepartment"
                    >
                      <img className="me-2" src="/assets/download-icon.svg" alt="" />
                      Edit Department
                    </a>
                  </li>
                  <li id="deleteAgentList" className="opacity-50 enable-delete">
                    <a
                      href="#/"
                      className="dropdown-item py-3 px-4"
                      data-bs-toggle="modal"
                      data-bs-target="#deleteContactModal"
                    >
                      <img className="me-2" src="/assets/delete.svg" alt="" />
                      Delete Agents
                    </a>
                  </li>

                  <li className="opacity-50 enable-delete dropdown-item-hide">
                    <a
                      href="#/"
                      className="dropdown-item py-3 px-4"
                      data-bs-toggle="modal"
                      data-bs-target="#deleteGroupModal"
                    >
                      <img className="me-2" src="/assets/user-pic.svg" alt="" />
                      Delete department
                    </a>
                  </li>
                </ul>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AgentsHeader;
