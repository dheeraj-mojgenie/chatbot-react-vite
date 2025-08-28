import React from 'react';
import Input from '../../../common/components/forms/Input';

function ManageLocalSwitches({
  show,
  carrierName,
  formik,
  localSwitch,
  groupId,
  carrierId,
  setShow,
  onClose,
}) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end overflow-scroll ${show ? 'show' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasLocalSwitch"
        aria-labelledby="offcanvasLocalSwitchLabel"
      >
        <div className="local-switch">
          <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
            <div>
              <p className="fs-16px text-primary fw-medium mb-0">Local Switch</p>
              <p className="mb-0">{carrierName}</p>
            </div>
            <div>
              <button
                type="button"
                className="btn-close"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                }}
              />
            </div>
          </div>
          <div className="offcanvas-body p-23px pt-0px">
            {localSwitch?.map((switchDetail, index) => (
              <div className="shadow-6 py-4 px-3 rounded mt-3" key={index}>
                <h5 className="fs-13px mb-2 px-1">{switchDetail?.attributes?.name}</h5>
                <div className="d-flex align-items-center justify-content-between py-2 edit-group px-1 rounded">
                  <div>
                    <p className="fs-13px mb-0">Switch name:</p>
                  </div>
                  <div>
                    <h6>{switchDetail?.attributes?.name}</h6>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-between py-2 edit-group px-1 rounded">
                  <div>
                    <p className="fs-13px mb-0">Carrier IP:</p>
                  </div>
                  <div>
                    <h6>{switchDetail?.attributes?.ip}</h6>
                  </div>
                </div>

                <div className="d-flex align-items-center justify-content-between py-2 edit-group px-1 rounded">
                  <div>
                    <p className="fs-13px mb-0">Port:</p>
                  </div>
                  <div>
                    <h6>{switchDetail?.attributes?.port}</h6>
                  </div>
                </div>

                <div className="d-flex align-items-center justify-content-between py-2 edit-group px-1 rounded">
                  <div>
                    <p className="fs-13px mb-0">Region:</p>
                  </div>
                  <div>
                    <h6>{switchDetail?.attributes?.region}</h6>
                  </div>
                </div>
              </div>
            ))}
            <div className="d-flex justify-content-start align-items-center gap-3 border-0 ps-0 mt-4 ">
              <button
                id="addSwitch"
                type="button"
                className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({ isVisible: true, type: 'add-switch' });
                  formik.setFieldValue('carrierGroup', groupId);
                  formik.setFieldValue('carrierMapping', carrierId);
                }}
              >
                Add Switch
              </button>
              <a
                href="#/"
                className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px d-none"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                Manage Local Switches
              </a>
            </div>
          </div>
        </div>
        <div className="add-local-switch d-none">
          <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-center">
            <div>
              <p className="fs-16px text-primary fw-medium mb-0">Add Local Switch</p>
              <p className="mb-0">Bharti Banglore</p>
            </div>
            <div>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              />
            </div>
          </div>
          <div className="offcanvas-body p-23px pt-0px">
            <Input
              label="Switch name"
              id="delete"
              placeholder="Enter switch name"
              type="textbox"
              disabled={false}
            />
            <Input
              label="Carrier IP"
              id="delete"
              placeholder="00:00:00:00"
              type="textbox"
              disabled={false}
            />
            <Input
              label="Switch Port"
              id="delete"
              placeholder="Enter port number"
              type="textbox"
              disabled={false}
            />
            <div className="mt-4">
              <label className="mb-1">Switch Port</label>
              <select
                value=""
                onChange={() => {}}
                className="form-select"
                aria-label="Default select example"
              >
                <option value="">Select an option</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </select>
            </div>
            <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-4">
              <button
                id="addPropertyButton"
                type="button"
                className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                Save
              </button>
              <a
                href="/#"
                className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                }}
              >
                Cancel
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default ManageLocalSwitches;
