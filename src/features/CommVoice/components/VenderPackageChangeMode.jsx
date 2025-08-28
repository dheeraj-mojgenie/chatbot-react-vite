import React from 'react';
import ImageBadgeWithTooltip from '../../../common/components/badges/ImageBadgeWithTooltip';

function VenderPackageChangeMode({
  show,
  onClose,
  details,
  setShow,
  packageName,
  billingMode,
  setBillingMode,
}) {
  const handleClose = () => {
    onClose();
  };
  if (show) {
    return (
      <>
        <div
          className="modal show"
          tabIndex="-1"
          id="planBillingModal"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog" style={{ maxWidth: '650px' }}>
            <div className="modal-content border-0">
              <div className="modal-content p-4">
                <div className="modal-header border-0">
                  <div className="d-flex flex-column">
                    <h4 className="modal-title text-dark fw-medium fs-15px">
                      Change Billing Mode -{' '}
                      <span className="text-secondary fw-normal">{packageName}</span>
                    </h4>
                  </div>

                  <a
                    href="#/"
                    type="button"
                    className="btn-close"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleClose();
                    }}
                  />
                </div>

                <div className="modal-body pt-0">
                  <div className="row">
                    <div className="d-flex flex-column mt-3 filter-title">
                      <h4 className="modal-title text-dark fw-medium fs-14px">
                        Choose billing mode
                      </h4>
                      <p className="text-secondary fs-13px">
                        Build package by picking a right billing structure.
                      </p>
                    </div>
                    <div className="mt-4">
                      <div className="invisible-checkboxes d-flex flex-column flex-lg-row gap-3">
                        <input
                          type="checkbox"
                          className="alerts-checkbox"
                          value="slab"
                          id="rb1"
                          checked={billingMode?.type === 'slab_billing'}
                          onChange={() => {}}
                        />
                        <label
                          className="checkbox-alias"
                          htmlFor="rb1"
                          onClick={() => {
                            setBillingMode({ type: 'slab_billing' });
                          }}
                        >
                          <div
                            id="slabBillingChange"
                            role="button"
                            className="d-flex p-4 gap-3 rounded bg-seashell vendor-pack"
                          >
                            <div>
                              <ImageBadgeWithTooltip
                                bgColor="white"
                                height="5"
                                width="5"
                                img="/assets/slab-billing.svg"
                                title=""
                              />
                            </div>
                            <div className="d-flex flex-column">
                              <a
                                href="# "
                                className="fw-medium vendor-bill mb-2"
                                onClick={(e) => {
                                  e.preventDefault();
                                }}
                              >
                                Slab Billing (Current)
                              </a>
                              <p className="mb-0 text-secondary">
                                Billing based on certain billing slab specified
                              </p>
                            </div>
                          </div>
                        </label>
                        <input
                          type="checkbox"
                          className="alerts-checkbox"
                          name="billingGroup"
                          value="condition"
                          id="rb2"
                          checked={billingMode?.type === 'conditional_billing'}
                          onChange={() => {}}
                        />
                        <label
                          className="checkbox-alias"
                          htmlFor="rb2"
                          onClick={() => {
                            setBillingMode({ type: 'conditional_billing' });
                          }}
                        >
                          <div
                            id="conditionalBillingChange"
                            role="button"
                            className="d-flex p-4 gap-3 rounded bg-seashell vendor-pack"
                          >
                            <div>
                              <ImageBadgeWithTooltip
                                bgColor="white"
                                height="5"
                                width="5"
                                img="/assets/slab-billing.svg"
                                title=""
                              />
                            </div>
                            <div className="d-flex flex-column">
                              <a
                                href="# "
                                className="fw-medium vendor-bill mb-2"
                                onClick={(e) => {
                                  e.preventDefault();
                                }}
                              >
                                Conditional Billing
                              </a>
                              <p className="mb-0 text-secondary" />
                              Billing based on the conditions provided
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-start gap-3 align-items-center border-0 ps-0 mt-5">
                    <button
                      id="addSlabButton"
                      type="button"
                      className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                      onClick={() => {
                        setShow({
                          id: details?.id || null,
                          attributes: {
                            stage: 2,
                            isVisible: true,
                            billingModeType: billingMode?.type,
                            actionType: details?.attributes?.actionType,
                          },
                        });
                      }}
                      disabled={packageName ? packageName?.trim() === '' : true}
                    >
                      Continue
                    </button>

                    <button
                      type="button"
                      className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                      onClick={() => {
                        handleClose();
                      }}
                    >
                      Cancel
                    </button>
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

export default VenderPackageChangeMode;
