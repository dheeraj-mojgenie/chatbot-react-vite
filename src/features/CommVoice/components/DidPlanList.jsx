import React from 'react';
import { Link } from 'react-router-dom';
import CheckboxTickChat from '../../../common/components/forms/CheckboxTIckChat';

function DidPlanList({
  id,
  numberPlan,
  planNumber,
  planDate,
  isEnabled,
  setShow,
  numberType,
  formik,
  handleExport,
}) {
  return (
    <div className="row bg-white border-transparent shadow-6 align-items-center p-2 p-lg-2 p-sm-2 py-4 py-lg-2 rounded mt-3 roles-box cursor-pointer mx-0 flex-wrap">
      <div className="d-flex gap-3 gap-sm-2 gap-lg-3 align-items-center roles-list col-lg-4 col-sm-3 col-12 mb-lg-0 mb-3 mb-sm-0">
        <Link to={`/comm-telephony/vendor-did/${id}`}>
          <div className="d-flex gap-3 align-items-center">
            <img src="/assets/did-icon.svg" alt="" />
            <h6 className="fs-13px fw-500 mb-0 text-primary vendor-text">{numberPlan || '---'}</h6>
          </div>
        </Link>
      </div>
      <div className="col-lg-2 col-sm-3 col-12">
        <p className="mb-0">
          Numbers <span className="fw-normal">{planNumber || '---'}</span>
        </p>
      </div>
      <div className="col-lg-3 col-sm-3 col-12">
        <p className="mb-0 mt-2 mt-sm-0">
          Last updated on <span className="fw-normal">{planDate || '---'}</span>
        </p>
      </div>
      <div className="col-lg-3 col-sm-3 col-12 mt-3 mt-lg-0 mt-sm-0">
        <div className="d-flex align-items-center justify-content-sm-end gap-3 gap-lg-3 gap-sm-1 py-lg-2 py-sm-2">
          <CheckboxTickChat
            checkid="activeId"
            title=""
            active={isEnabled}
            onChange={() => {}}
            onClick={() => {
              setShow({
                isVisible: true,
                type: `${isEnabled ? 'disable-did-plan' : 'enable-did-plan'}`,
                key: `${isEnabled ? 'Disable' : 'Enable'}`,
                name: numberPlan,
                id,
                isEnabled,
              });
            }}
            toolTipId="enableDisable"
            toolTipContent="Enable/Disable"
          />
          <div className="dropdown float-end">
            <a href="/#" role="button" className="" data-bs-toggle="dropdown" aria-expanded="false">
              <img src="/assets/vertical-dot.svg" alt="" />
            </a>
            <ul className="dropdown-menu dropdown-menu-group p-1">
              <li id="exportPlan">
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    handleExport(
                      [
                        {
                          type: 'telephony_vendor_number_plans',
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
                      isVisible: true,
                      type: 'edit-numbering-plan',
                      planDetails: { name: numberPlan, numberType, enable: isEnabled, id },
                    });
                    formik.setFieldValue('planName', numberPlan);
                    formik.setFieldValue('numberType', numberType);
                    formik.setFieldValue('enable', isEnabled);
                  }}
                  data-tooltip-id="edit-numbering-plan"
                >
                  <div className="d-flex gap-2 align-items-center">
                    <p className="mb-0"> Edit</p>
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
                      isVisible: true,
                      id,
                      type: 'delete-numbering-plan',
                      Plan: { name: numberPlan },
                    });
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

export default DidPlanList;
