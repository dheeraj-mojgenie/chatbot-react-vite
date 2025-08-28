import React from 'react';
import Select2 from './Select2';

function EditDepartment() {
  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="offcanvasEditDepartment"
      aria-labelledby="offcanvasEditDepartmentLabel"
    >
      <div className="offcanvas-header offcanvas-header-title p-23px pb-10px">
        <div className="d-flex">
          <div className="d-flex flex-column gap-2">
            <h5
              className="mb-0 offcanvas-title text-dark fs-16px fw-medium"
              id="offcanvasEditContactLabel"
            >
              Edit Department
            </h5>
            <p className="mb-0 fs-13px text-primary">
              Modify more departments and organize your agents more efficiently.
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
        <div className="mt-4">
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
        </div>

        <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-5">
          <a
            href="#/"
            id="editDepartment"
            data-bs-dismiss="offcanvas"
            role="button"
            className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
          >
            Save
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

export default EditDepartment;
