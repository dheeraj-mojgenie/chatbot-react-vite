import React from 'react';
import CheckboxTickChat from '../../../common/components/forms/CheckboxTIckChat';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function CarrierPackageDetails({ show, onClose, setShow, packageDetails }) {
  const handleClose = () => {
    onClose();
  };

  if (show) {
    return (
      <>
        <div
          className="modal show"
          tabIndex="-1"
          id="slabBillingModal"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog" style={{ minWidth: '650px' }}>
            <div className="modal-content border-0" style={{ width: 'max-content' }}>
              <div className="modal-content p-4">
                <div className="modal-header border-0">
                  <div className="d-flex gap-3 align-items-center">
                    <h4 className="modal-title text-primary fw-medium fs-15px">
                      <img className="pe-2" src="/assets/slab-bill.svg" alt="" />{' '}
                      {packageDetails?.packageName}
                    </h4>
                  </div>
                  <a
                    href="#/"
                    type="button"
                    className="btn-close"
                    onClick={(e) => {
                      e.preventDefault();
                      handleClose();
                    }}
                  />
                </div>

                <div className="modal-body pt-0">
                  <div className="row justify-content-between bg-pattens-blue align-items-center p-2 p-lg-2 p-sm-2 py-4 py-lg-2 rounded mt-3 cursor-pointer mx-0 flex-wrap">
                    <div className="d-flex gap-3 gap-sm-2 gap-lg-3 align-items-center roles-list col-lg-6 col-sm-6 col-12 mb-lg-0 mb-3 mb-sm-0">
                      <div className="d-flex gap-3 align-items-center">
                        <img src="/assets/slab-change.svg" alt="" />
                      </div>
                      <div>
                        <p className="mb-0 fw-500">
                          {packageDetails?.billingMode === 'slab_billing' ? 'Slab Billing' : ''}
                          {packageDetails?.billingMode === 'conditional_billing'
                            ? 'Conditional Billing'
                            : ''}
                        </p>
                      </div>
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          setShow({
                            isVisible: true,
                            id: packageDetails?.id || null,
                            attributes: {
                              stage: 1,
                              isVisible: true,
                              billingModeType: packageDetails?.billingMode,
                              actionType: 'edit-carrier-package',
                              packageName: packageDetails?.packageName,
                            },
                          });
                        }}
                      >
                        <a href="#/" className="text-blue-active">
                          Change
                        </a>
                      </div>
                    </div>

                    <div className="col-lg-2 col-sm-6 col-12 mt-3 mt-lg-0 mt-sm-0">
                      <div className="abc-sample d-flex align-items-center px-2 px-lg-2 px-sm-3 justify-content-end py-3 gap-3 gap-lg-3 gap-sm-1 py-lg-3 py-sm-2">
                        <p className="mb-0 d-none d-md-block d-flex">Enable</p>
                        <div className="d-flex align-items-center flex-row-reverse justify-content-between flex-wrap">
                          <label className="switch">
                            <CheckboxTickChat
                              checkid="activeId"
                              title=""
                              checked={packageDetails?.isEnable}
                              onChange={() => {}}
                              onClick={() => {
                                setShow({
                                  isVisible: true,
                                  type: `${
                                    packageDetails?.isEnable
                                      ? 'disable-carrier-package'
                                      : 'enable-carrier-package'
                                  }`,
                                  key: `${packageDetails?.isEnable ? 'Disable' : 'Enable'}`,
                                  id: packageDetails?.id,
                                  packageName: packageDetails?.packageName,
                                  billingModeType: packageDetails?.billingMode,
                                });
                              }}
                              active={packageDetails?.isEnable}
                            />
                            <span className="slider round" />
                          </label>
                          <span className="fw-normal text-primary check-title" />
                        </div>
                        <div className="border-start d-flex gap-3 ms-2 ps-3">
                          <div className="d-flex gap-2 align-items-center">
                            <img src="/assets/Export.svg" alt="" />
                            Export
                          </div>
                        </div>
                        <div className="border-start d-flex gap-3 ms-2 ps-3">
                          <a
                            href="#/"
                            className="dropdown-item hover-white d-flex align-items-center justify-content-center"
                            onClick={(e) => {
                              e.preventDefault();
                              setShow({
                                isVisible: true,
                                id: packageDetails?.id || null,
                                attributes: {
                                  stage: 1,
                                  isVisible: true,
                                  billingModeType: packageDetails?.billingMode,
                                  actionType: 'edit-carrier-package',
                                  packageName: packageDetails?.packageName,
                                },
                              });
                            }}
                          >
                            <img src="/assets/PencilSimpleLine.svg" alt="" />
                          </a>
                          <a
                            href="#/"
                            className="dropdown-item hover-white d-flex align-items-center justify-content-center"
                            onClick={(e) => {
                              e.preventDefault();
                              setShow({
                                id: packageDetails?.id || null,
                                isVisible: true,
                                type: 'delete-carrier-package',
                                packageName: packageDetails?.packageName,
                              });
                            }}
                          >
                            <img src="/settings/Trash.svg" alt="" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="table-responsive mt-4">
                    {packageDetails?.billingMode === 'slab_billing' && (
                      <>
                        <table className="table carrier-table">
                          <thead className="mb-5">
                            <tr>
                              <th scope="col">Slab</th>
                              <th scope="col">Start Minute</th>
                              <th scope="col">End Minute</th>
                              <th scope="col">Carrier Plan</th>
                            </tr>
                          </thead>
                          <tbody>
                            {packageDetails?.billingSlabs &&
                              packageDetails?.billingSlabs?.map((slab, index) => (
                                <tr key={index}>
                                  <td>{slab?.id || '---'}</td>
                                  <td>{slab?.startMinute || '---'}</td>
                                  <td>{slab?.endMinute || '---'}</td>
                                  <td>{slab?.planId || '---'}</td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                        {packageDetails?.billingSlabs?.length === 0 && (
                          <NoMatchingRecords title="No Slab billing Data Available" />
                        )}
                      </>
                    )}
                    {packageDetails?.billingMode === 'conditional_billing' && (
                      <>
                        <table className="table carrier-table">
                          <thead className="mb-5">
                            <tr>
                              <th scope="col">ID</th>
                              <th scope="col">Condition</th>
                              <th scope="col">Conditional Minute</th>
                              <th scope="col">Start Minute</th>
                              <th scope="col">End Minute</th>
                              <th scope="col">Carrier Plan</th>
                              <th scope="col">Else Carrier Plan</th>
                            </tr>
                          </thead>
                          <tbody>
                            {packageDetails?.billingConditions &&
                              packageDetails?.billingConditions?.map((Conditional, index) => (
                                <tr key={index}>
                                  <td>{Conditional?.id || '---'}</td>
                                  <td>{Conditional?.condition_id || '---'}</td>
                                  <td>{Conditional?.conditional_minute || '---'}</td>
                                  <td>{Conditional?.startminute || '---'}</td>
                                  <td>{Conditional?.endMinute || '---'}</td>
                                  <td>{Conditional?.carrierplan_id || '---'}</td>
                                  <td>{Conditional?.else_carrierplan_id || '---'}</td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                        {packageDetails?.billingConditions?.length === 0 && (
                          <NoMatchingRecords title="No Conditional billing Data Available" />
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop show" />
      </>
    );
  }
  return null;
}

export default CarrierPackageDetails;
