import React from 'react';
import { Link } from 'react-router-dom';
import GoBack from '../components/common/GoBack';
import CustomSelect from '../components/common/CustomSelect';
import CommAdminCentre from '../components/layout/CommAdminCentre';

function UsersAssign() {
  return (
    <CommAdminCentre>
      <div id="tabsItem" className="scrollbox w-100">
        <div className="scrollbox-content w-100 d-lg-flex flex-column gap-3 h-100">
          <div className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px">
            <div className="d-flex d-md-none align-items-center gap-2 mb-22px">
              <div>
                <GoBack />
              </div>
              <p className="text-primary fw-medium fs-16px mb-0">Assign license</p>
            </div>
            <div className="d-none d-md-flex justify-content-between">
              <nav
                className="mb-2"
                style={{ '--bs-breadcrumb-divider': 'url(/svg/icons/arrow-forward.svg)' }}
                aria-label="breadcrumb"
              >
                <ol className="breadcrumb fs-16px mb-0">
                  <li className="breadcrumb-item">
                    <Link to="/comm-admin-centre/users">Users</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <Link to="/comm-admin-centre/users">User details</Link>
                  </li>
                  <li className="breadcrumb-item fw-medium text-primary active" aria-current="page">
                    Assign license
                  </li>
                </ol>
              </nav>
            </div>
            <p className="d-none d-block fs-14px text-secondary mb-5">
              Create an Agent only by assigning a product license Agents can access to the product
              console as a Permanent or a Temporary Agent. you can also give the agent a supervisor
              role
            </p>
            <div className="d-flex flex-column flex-md-row justify-content-between gap-3 gap-md-0">
              <p className="text-secondary fs-16px fs-md-18px mb-0">Assign Product license</p>
              <div className="d-flex align-items-center gap-10px mb-4">
                <img src="/svg/icons/cart.svg" alt="" />
                <Link className="text-decoration-none fs-14px text-blue-active me-1" to="/">
                  Purchase License
                </Link>
              </div>
            </div>
            <div>
              <p className="fs-12px text-secondary mb-1">Account</p>
              <div className="d-flex align-items-center gap-10px mb-4">
                <Link
                  className="text-decoration-none fw-medium fs-14px text-blue-active me-1"
                  to="/"
                >
                  abcinternational.comm.com
                </Link>
                <button
                  type="button"
                  className="btn p-0"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-html="true"
                  data-bs-title="This is the Account url. You can <br/> click on it to open the product."
                >
                  <img
                    className="cursor-pointer o-85-hover"
                    src="/svg/icons/info-gray.svg"
                    alt=""
                  />
                </button>
                <button
                  type="button"
                  className="btn p-0"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-html="true"
                  data-bs-title="Click to copy"
                >
                  <img
                    className="cursor-pointer o-85-hover"
                    src="/svg/icons/copy-gray.svg"
                    alt=""
                  />
                </button>
              </div>
              <p className="text-secondary mb-3">1 license applied</p>
              <div className="d-flex flex-column gap-3">
                <div className="input-group bg-ghost-white bg-md-none rounded flex-row-reverse flex-md-row position-relative">
                  <div className="input-group-text input-check-wrapper bg-ghost-white border-0 align-self-start align-self-md-center ps-4 pt-5 pe-4 position-absolute position-md-relative right-0 top-0 bottom-md-unset zindex-1 bottom-md-0 rounded">
                    <input
                      className="form-check-input w-18px h-18px mt-0"
                      type="radio"
                      name="assignProduct"
                      defaultValue=""
                      aria-label="Radio button for following text input"
                    />
                  </div>
                  <div className="form-control bg-ghost-white d-flex flex-column flex-md-row justify-content-between gap-3 gap-md-0 border-0 py-4 pe-4 rounded">
                    <div className="d-flex align-items-center gap-3 gap-md-5 pe-0 pe-md-5">
                      <img src="/svg/icons/chat.svg" alt="" />
                      <div className="d-flex flex-column">
                        <p className="text-primary fw-medium mb-2">Comm Chat</p>
                        <div className="d-flex align-items-center gap-3">
                          <div className="bg-tropical-blue rounded text-blueberry py-1 px-2">
                            Plan: <span className="fw-medium">Basic</span>
                          </div>
                          <p className="text-secondary mb-0">3 of 5 assigned</p>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex flex-column align-items-start align-items-md-end">
                      <div className="form-check d-flex align-items-center ps-0 gap-3">
                        <input
                          className="form-check-input m-0"
                          type="radio"
                          name="assignProductAgent1"
                          id="flexRadioDefault1"
                        />
                        <label className="form-check-label" htmlFor="flexRadioDefault1">
                          Permanent Agent
                          <button
                            type="button"
                            className="btn py-0"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            data-bs-html="true"
                            data-bs-title="Is a full-time agent who will login to the product console everyday"
                          >
                            <img src="/svg/icons/info-gray-alt.svg" alt="" width="18" height="18" />
                          </button>
                        </label>
                      </div>
                      <div className="form-check d-flex align-items-center ps-0 gap-3">
                        <input
                          className="form-check-input m-0"
                          type="radio"
                          name="assignProductAgent1"
                          id="flexRadioDefault2"
                          defaultChecked
                        />
                        <label className="form-check-label" htmlFor="flexRadioDefault2">
                          Temporary Agent
                          <button
                            type="button"
                            className="btn py-0"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            data-bs-html="true"
                            data-bs-title="Is a full-time agent who will login to the product console everyday"
                          >
                            <img src="/svg/icons/info-gray-alt.svg" alt="" width="18" height="18" />
                          </button>
                        </label>
                      </div>
                    </div>
                    <div className="col-12 col-md-3 mt-n4">
                      <CustomSelect label="Select Role" value="Agent" id="" />
                    </div>
                  </div>
                </div>
                <div className="input-group bg-ghost-white bg-md-none rounded-3 flex-row-reverse flex-md-row position-relative">
                  <div className="input-group-text input-check-wrapper bg-ghost-white border-0 align-self-start align-self-md-center ps-4 pt-5 pe-4 position-absolute position-md-relative right-0 top-0 bottom-md-unset zindex-1 bottom-md-0 rounded">
                    <input
                      className="form-check-input w-18px h-18px mt-0"
                      type="radio"
                      name="assignProduct"
                      defaultValue=""
                      aria-label="Radio button for following text input"
                    />
                  </div>
                  <div className="form-control bg-ghost-white d-flex flex-column flex-md-row gap-3 justify-content-between border-0 gap-3 gap-md-0 py-4 pe-4">
                    <div className="d-flex align-items-center gap-3 gap-md-5 pe-0 pe-md-5">
                      <img src="/svg/icons/mic.svg" alt="" />
                      <div className="d-flex flex-column">
                        <p className="text-primary fw-medium mb-2">Comm Voice</p>
                        <div className="d-flex align-items-center gap-3">
                          <div className="bg-tropical-blue rounded text-blueberry py-1 px-2">
                            Plan: <span className="fw-medium">Basic</span>
                          </div>
                          <p className="text-secondary mb-0">3 of 5 assigned</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-3 mt-n4">
                      <CustomSelect label="Select Role" value="" id="" />
                    </div>
                  </div>
                </div>
                <div className="input-group bg-ghost-white bg-md-none rounded-3 flex-row-reverse flex-md-row position-relative">
                  <div className="input-group-text input-check-wrapper bg-ghost-white border-0 align-self-start align-self-md-center ps-4 pt-5 pe-4 position-absolute position-md-relative right-0 top-0 bottom-md-unset zindex-1 bottom-md-0 rounded">
                    <input
                      className="form-check-input w-18px h-18px mt-0"
                      type="radio"
                      name="assignProduct"
                      defaultValue=""
                      aria-label="Radio button for following text input"
                    />
                  </div>
                  <div className="form-control bg-ghost-white d-flex flex-column flex-md-row gap-3 justify-content-between border-0 gap-3 gap-md-0 py-4 pe-4">
                    <div className="d-flex align-items-center gap-3 gap-md-5 pe-0 pe-md-5">
                      <img src="/svg/icons/connect.svg" alt="" />
                      <div className="d-flex flex-column">
                        <p className="text-primary fw-medium mb-2">Comm Omnichannel</p>
                        <div className="d-flex align-items-center gap-3">
                          <div className="bg-tropical-blue rounded text-blueberry py-1 px-2">
                            Plan: <span className="fw-medium">Basic</span>
                          </div>
                          <p className="text-secondary mb-0">3 of 5 assigned</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-3 mt-n4">
                      <CustomSelect label="Select Role" value="" id="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p className="fs-12px text-secondary mb-1 mt-4">Account</p>
              <div className="d-flex align-items-center gap-10px mb-4">
                <Link
                  className="text-decoration-none fw-medium fs-14px text-blue-active me-1"
                  to="/"
                >
                  abcinternational.comm.com
                </Link>
                <button
                  type="button"
                  className="btn p-0"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-html="true"
                  data-bs-title="This is the Account url. You can <br/> click on it to open the product."
                >
                  <img
                    className="cursor-pointer o-85-hover"
                    src="/svg/icons/info-gray.svg"
                    alt=""
                  />
                </button>
                <button
                  type="button"
                  className="btn p-0"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-html="true"
                  data-bs-title="Click to copy"
                >
                  <img
                    className="cursor-pointer o-85-hover"
                    src="/svg/icons/copy-gray.svg"
                    alt=""
                  />
                </button>
              </div>
              <p className="text-secondary mb-3">1 license applied</p>
              <div className="d-flex flex-column gap-3 rounded-4">
                <div className="input-group bg-ghost-white bg-md-none rounded flex-row-reverse flex-md-row position-relative">
                  <div className="input-group-text input-check-wrapper bg-ghost-white border-0 align-self-start align-self-md-center ps-4 pt-5 pe-4 position-absolute position-md-relative right-0 top-0 bottom-md-unset zindex-1 bottom-md-0 rounded">
                    <input
                      className="form-check-input w-18px h-18px mt-0"
                      type="radio"
                      name="assignProduct"
                      defaultValue=""
                      aria-label="Radio button for following text input"
                    />
                  </div>
                  <div className="form-control bg-ghost-white d-flex flex-column flex-md-row justify-content-between gap-3 gap-md-0 border-0 py-4 pe-4 rounded">
                    <div className="d-flex align-items-center gap-3 gap-md-5 pe-0 pe-md-5">
                      <img src="/svg/icons/chat.svg" alt="" />
                      <div className="d-flex flex-column">
                        <p className="text-primary fw-medium mb-2">Comm Chat</p>
                        <div className="d-flex align-items-center gap-3">
                          <div className="bg-tropical-blue rounded text-blueberry py-1 px-2">
                            Plan: <span className="fw-medium">Basic</span>
                          </div>
                          <p className="text-secondary mb-0">3 of 5 assigned</p>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex flex-column align-items-start align-items-md-end">
                      <div className="form-check d-flex align-items-center ps-0 gap-3">
                        <input
                          className="form-check-input m-0"
                          type="radio"
                          name="assignProductAgent2"
                          id="flexRadioDefault1"
                        />
                        <label className="form-check-label" htmlFor="flexRadioDefault1">
                          Permanent Agent
                          <button
                            type="button"
                            className="btn py-0"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            data-bs-html="true"
                            data-bs-title="Is a full-time agent who will login to the product console everyday"
                          >
                            <img src="/svg/icons/info-gray-alt.svg" alt="" width="18" height="18" />
                          </button>
                        </label>
                      </div>
                      <div className="form-check d-flex align-items-center ps-0 gap-3">
                        <input
                          className="form-check-input m-0"
                          type="radio"
                          name="assignProductAgent2"
                          id="flexRadioDefault2"
                          defaultChecked
                        />
                        <label className="form-check-label" htmlFor="flexRadioDefault2">
                          Temporary Agent
                          <button
                            type="button"
                            className="btn py-0"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            data-bs-html="true"
                            data-bs-title="Is a full-time agent who will login to the product console everyday"
                          >
                            <img src="/svg/icons/info-gray-alt.svg" alt="" width="18" height="18" />
                          </button>
                        </label>
                      </div>
                    </div>
                    <div className="col-12 col-md-3 mt-n4">
                      <CustomSelect label="Select Role" value="Agent" id="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="d-flex gap-3 mt-4">
              <button type="button" className="btn btn-black fw-medium fs-14px px-4">
                Save
              </button>
              <Link
                to="/comm-admin-centre/users"
                className="btn btn-outline-black border fw-medium fs-14px px-4"
              >
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </div>
    </CommAdminCentre>
  );
}

export default UsersAssign;
