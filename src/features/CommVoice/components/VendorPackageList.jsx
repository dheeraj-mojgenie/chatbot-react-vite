import React from 'react';
import CheckboxTickChat from '../../../common/components/forms/CheckboxTIckChat';

function VendorPackageList({
  id,
  packageName,
  billingMode,
  lastUpdatedOn,
  enabled,
  setShow,
  billingConditions = [],
  billingSlabs = [],
  handleBulkExport = () => {},
}) {
  return (
    <div className="row justify-content-between border-transparent bg-white align-items-center p-2 p-lg-2 p-sm-2 py-4 py-lg-2 rounded mt-3 shadow-6 roles-box cursor-pointer mx-0 flex-wrap border-transparent ">
      <div className="d-flex gap-3 gap-sm-2 gap-lg-3 align-items-center roles-list col-lg-4 col-sm-3 col-12 mb-lg-0 mb-3 mb-sm-0">
        <div className="d-flex gap-3 align-items-center">
          <img src="/assets/carrier-plan-icon.svg" alt="" />
          <a
            href="#/"
            className="fs-13px fw-500 mb-0 text-primary vendor-text"
            onClick={(e) => {
              e.preventDefault();
              setShow({
                isVisible: true,
                type: 'carrier-package-details',
                data: {
                  id,
                  packageName,
                  billingMode,
                  isEnable: enabled,
                  billingConditions,
                  billingSlabs,
                },
              });
            }}
          >
            {packageName || '---'}
          </a>
        </div>
      </div>
      <div className="col-lg-2 col-sm-2 col-12">
        <p className="mb-0">{billingMode || '---'}</p>
      </div>
      <div className="col-lg-3 col-sm-3 col-12">
        <p className="mb-0 text-secondary">
          Last updated on <span className="fw-normal">{lastUpdatedOn || '---'}</span>
        </p>
      </div>
      <div className="col-lg-3 col-sm-3 col-12 mt-3 mt-lg-0 mt-sm-0">
        <div className="d-flex align-items-center justify-content-sm-end gap-3 gap-lg-3 gap-sm-1 py-lg-2 py-sm-2">
          <CheckboxTickChat
            checkid="activeId"
            title=""
            checked={enabled}
            onChange={() => {}}
            onClick={() => {
              setShow({
                isVisible: true,
                type: `${enabled ? 'disable-carrier-package' : 'enable-carrier-package'}`,
                key: `${enabled ? 'Disable' : 'Enable'}`,
                id,
                packageName,
                billingModeType: billingMode,
              });
            }}
            active={enabled}
          />
          <div className="dropdown float-end">
            <a href="#/" role="button" className="" data-bs-toggle="dropdown" aria-expanded="false">
              <img src="/assets/vertical-dot.svg" alt="" />
            </a>
            <ul className="dropdown-menu dropdown-menu-group p-1">
              <li>
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({
                      id: id || null,
                      type: 'edit-carrier-package',
                      attributes: {
                        stage: 1,
                        isVisible: true,
                        billingModeType: billingMode,
                        actionType: 'edit-carrier-package',
                        packageName,
                      },
                    });
                  }}
                >
                  <div className="d-flex gap-2 align-items-center">
                    <p className="mb-0"> Edit</p>
                  </div>
                </a>
              </li>
              <li id="exportPlan">
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBulkExport(
                      [
                        {
                          type: 'telephony_vendor_carrier_packages',
                          id: parseInt(id, 10),
                        },
                      ],
                      'csv'
                    );
                  }}
                >
                  <div className="d-flex gap-2 align-items-center">
                    <p className="mb-0"> Export</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({
                      id: id || null,
                      type: 'package-change-mode',
                      attributes: {
                        stage: 1,
                        isVisible: true,
                        billingModeType: billingMode,
                        actionType: 'package-change-mode',
                        packageName,
                      },
                    });
                  }}
                >
                  <div className="d-flex gap-2 align-items-center">
                    <p className="mb-0"> Change mode</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({ id, isVisible: true, type: 'delete-carrier-package', packageName });
                  }}
                >
                  <div className="d-flex gap-2 align-items-center">
                    <p className="mb-0"> Delete</p>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VendorPackageList;
