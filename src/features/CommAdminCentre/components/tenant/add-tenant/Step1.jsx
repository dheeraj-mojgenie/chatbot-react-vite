import React from 'react';

function Step1({ onTypeChange }) {
  return (
    <div className="stepper-container mt-5">
      <div className="row justify-content-center w-100">
        <div className="col-lg-8">
          <div>
            <div className="step-tenant-content">
              <div className="form-container">
                <div>
                  <h4 className="fs-14px fw-500 mt-0 mb-4 pt-2">How would you like to proceed?</h4>
                  <div className="row mb-3">
                    <div className="col-lg-6 mb-lg-0 mb-3">
                      <div
                        className="d-flex gap-4 rounded-2 p-4"
                        style={{
                          border: '1px solid #A5B3D56B',
                          boxShadow: '0px 2px 4px 0px #0000001F',
                          height: '100%',
                        }}
                      >
                        <div>
                          <img
                            src="/tenant/free-trail-image.svg"
                            alt=""
                            style={{ width: '90px' }}
                          />
                        </div>
                        <div>
                          <h4 className="fs-14px fw-500 mb-3">Start as a Free Trial</h4>
                          <p className="fs-13px mb-3">
                            Start 30 days free trial. Can assign a subscription later
                          </p>
                          <div>
                            <a
                              href="#/"
                              className="button-blue-white"
                              onClick={(e) => {
                                e.preventDefault();
                                onTypeChange('free-trial');
                              }}
                            >
                              Start Free Trial
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6 mb-lg-0 mb-3">
                      <div
                        className="d-flex gap-4 rounded-2 p-4"
                        style={{
                          border: '1px solid #A5B3D56B',
                          boxShadow: '0px 2px 4px 0px #0000001F',
                          height: '100%',
                        }}
                      >
                        <div>
                          <img
                            src="/tenant/use-subscription.svg"
                            alt=""
                            style={{ width: '90px' }}
                          />
                        </div>
                        <div>
                          <h4 className="fs-14px fw-500 mb-3">Use Comm Subscription</h4>
                          <p className="fs-13px mb-3">
                            Create tenant along with a subscription plan.
                          </p>
                          <div>
                            <a
                              href="#/"
                              className="button-blue-white"
                              onClick={(e) => {
                                e.preventDefault();
                                onTypeChange('subscription');
                              }}
                            >
                              Use Comm Subscription
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Step1;
