import React from 'react';

function Branding() {
  return (
    <div className="col-lg-12 col-sm-12">
      <div className="mt-5">
        <button
          type="button"
          id="updateTheme"
          className=" A d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-4 py-12px"
        >
          Update Theme
        </button>

        <button
          type="button"
          id="newTheme"
          data-bs-toggle="modal"
          data-bs-target="#newtheme"
          className=" B d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-4 py-12px "
        >
          Save as new theme
        </button>
      </div>
      <div className="d-flex justify-content-between align-items-center bg-ash-white p-3 py-4 rounded mt-5 flex-wrap gap-4">
        <h6 className="mb-0 fs-14">
          Don’t want to see the
          <b className="ps-1">Powered by: Gsoftcomm</b>” branding line in the widget bottom?
        </h6>
        <div>
          <label className="switch">
            <input
              className="check-powered"
              type="checkbox"
              id="check-powered"
              onChange={() => {}}
            />
            <span className="slider round" />
          </label>
          <span className="fw-normal text-primary check-title ps-2">Hide branding</span>
        </div>
      </div>
    </div>
  );
}

export default Branding;
