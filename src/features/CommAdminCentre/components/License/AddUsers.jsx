import React, { useState } from 'react';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';

function AddUser() {
  const [select, setSelect] = useState(false);
  return (
    <>
      {select === false ? (
        <div className="d-flex justify-content-between mb-3">
          <div className=" col-5 col-md-3">
            <SearchWithBorder placeholderText="Search" onChange={() => {}} clearBtn={() => {}} />
          </div>
          <button
            type="button"
            className="btn btn-black o-85-hover fw-medium"
            onClick={() => {
              setSelect(true);
            }}
          >
            Add User
          </button>
        </div>
      ) : null}
      {select === true ? (
        <>
          <div className="d-flex justify-content-between mb-5">
            <div className="col-5 col-md-3">
              <SearchWithBorder placeholderText="Search" onChange={() => {}} clearBtn={() => {}} />
            </div>
          </div>
          <div className="bg-white rounded shadow d-flex flex-column flex-md-row align-items-center justify-content-between p-4 mb-4">
            <div className="w-100">
              <p className="text-primary mb-3">Select users (2 users selected)</p>
              <div className="border rounded d-flex gap-1 p-1 col-12 col-md-4">
                <div
                  className="alert alert-gray-blue border-0 alert-dismissible py-1 py-md-3 ps-1 ps-md-3 fade show mb-0"
                  role="alert"
                >
                  James Watson
                  <button
                    type="button"
                    className="btn-close bottom-0 py-2 py-md-3"
                    data-bs-dismiss="alert"
                    aria-label="Close"
                  />
                </div>
                <div
                  className="alert alert-gray-blue border-0 alert-dismissible py-1 py-md-3 ps-1 ps-md-3  fade show mb-0"
                  role="alert"
                >
                  Kevin Broad
                  <button
                    type="button"
                    className="btn-close bottom-0 py-2 py-md-3 my-auto"
                    data-bs-dismiss="alert"
                    aria-label="Close"
                  />
                </div>
              </div>
              <div className="d-flex gap-3 mt-4">
                <img src="/svg/icons/info-gray-alt.svg" alt="" width="18" height="18" />
                <p className="text-secondary mb-0">
                  You have to manualy apply license to the user once created
                </p>
              </div>
            </div>
            <div className="d-flex align-self-start mt-3 gap-3">
              <button
                type="button"
                className="btn btn-black fw-medium ws-nowrap"
                onClick={() => {
                  setSelect(false);
                }}
              >
                Add User
              </button>
              <button
                type="button"
                className="btn btn-white border"
                onClick={() => setSelect(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}

export default AddUser;
