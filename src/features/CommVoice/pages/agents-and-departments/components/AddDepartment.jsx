import React from 'react';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';
import Select2 from './Select2';

function AddDepartment() {
  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="offcanvasAddCompany"
      aria-labelledby="offcanvasAddCompanyLabel"
    >
      <div className="offcanvas-header offcanvas-header-title p-23px pb-10px">
        <div className="d-flex">
          <div className="d-flex flex-column gap-2">
            <h5
              className="mb-0 offcanvas-title text-dark fs-16px fw-medium"
              id="offcanvasAddCompanyLabel"
            >
              Add Department
            </h5>
            <p className="mb-0 fs-13px text-primary">
              Add more companies and organize your contacts more efficiently..
            </p>
          </div>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
      </div>
      <div className="offcanvas-body p-23px pt-0px">
        <div>
          <div className="form-group w-100 mt-3">
            <label className="text-primary mb-1 label-mandatory" htmlFor="department">
              Department name
            </label>
            <input
              type="text"
              className="form-control bg-white"
              id="department"
              value="Human Resource"
              placeholder="Name"
            />
          </div>

          <div className="form-group w-100 mt-3">
            <label className="text-primary mb-1 label-mandatory" htmlFor="extension">
              Department Extension
            </label>
            <input
              type="text"
              disabled="true"
              className="form-control"
              id="extension"
              value="783905"
              placeholder="Extension"
            />
          </div>
          <div className="form-group mt-3">
            <label className="mb-1">Add agents to the department (Optional)</label>
            <Select2 />
          </div>

          <div>
            <div className="d-flex flex-column mt-3 filter-title">
              <p className="mb-0 text-secondary fw-medium fs-13px mb-2">Carriers (optional)</p>
              <div className="dropdown-center">
                <button
                  className="form-control w-100 text-start bg-white py-2 mb-4 btn-select-agent"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div className="d-flex gap-2">
                    <div
                      className="alert alert-dismissible bg-original-gray px-2 fade show py-1 d-flex justify-content-between gap-2 align-items-center mb-0"
                      role="alert"
                      id="virginBanglurSelected"
                    >
                      <div>Steven Paul</div>
                      <a href="#/" data-bs-dismiss="alert" aria-label="Close">
                        <img src="/assets/close-alert.svg" alt="" />
                      </a>
                    </div>

                    <div
                      className="alert alert-dismissible bg-original-gray px-2 fade show py-1 d-flex justify-content-between gap-2 align-items-center mb-0"
                      role="alert"
                      id="virginBanglurSelected"
                    >
                      <div>Marry Sam</div>
                      <a href="#/" data-bs-dismiss="alert" aria-label="Close">
                        <img src="/assets/close-alert.svg" alt="" />
                      </a>
                    </div>
                  </div>
                </button>

                <ul className="dropdown-menu shadow-6 p-3 w-100">
                  <div className="w-100 w-md-auto mt-3 mb-3">
                    <SearchWithBorder placeholderText="Search agent" />
                  </div>
                  <div className="mt-4">
                    <div className="search-agent-dropdown">
                      <h6 className="fs-13px fw-500 mt-4">Alex Daniel</h6>
                      <p>
                        <span>Product admin</span> | stevenpaul@123.com
                      </p>
                    </div>

                    <div className="search-agent-dropdown">
                      <h6 className="fs-13px fw-500 mt-4">Anne Teak</h6>
                      <p>
                        <span>Agent</span> | stevenpaul@123.com
                      </p>
                    </div>

                    <div className="search-agent-dropdown">
                      <h6 className="fs-13px fw-500 mt-4">Augusta Wind</h6>
                      <p>
                        <span>Agent</span> | stevenpaul@123.com
                      </p>
                    </div>
                  </div>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-3">
          <a
            href="#/"
            id="addDepartment"
            role="button"
            data-bs-dismiss="offcanvas"
            className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
          >
            Add Department
          </a>
          <button
            type="button"
            className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
            data-bs-dismiss="offcanvas"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddDepartment;
