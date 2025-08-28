import React, { useEffect, useState } from 'react';
import ModalButton from '../../../../common/components/modals/ModalButton';
import ProgressBar from './ProgressBar';
import Modal from '../../../../common/components/modals/Modal';
import ModalClose from '../../../../common/components/modals/ModalClose';
import WarningBadge from '../../../../common/components/badges/WarningBadge';
import ProductLicenseAssociated from './ProductLicenseAssociated';
import CommMigrationDetails from './CommMigrationDetails';

function MigrationRequest() {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);
  //   const handleNumberInput = (e) => {
  //     let maxNum = 6;

  //     let inputVal = e.target.value;

  //     if (!Number.isInteger(Number(inputVal))) {
  //       inputVal = inputVal.replace(/\D/g, '');
  //     }

  //     if (inputVal.length > maxNum) {
  //       inputVal = inputVal.slice(0, maxNum);
  //     }

  //     e.target.value = inputVal;
  //   };
  function OTPInput() {
    const inputs = document.querySelectorAll('#otp > *[id]');
    for (let i = 0; i < inputs.length - 1; i += 1) {
      if (i === 0) {
        inputs[i].focus();
      }
      inputs[i].addEventListener('input', (e) => {
        const maxNum = 1;
        let inputVal = e.target.value;
        if (!Number.isInteger(Number(inputVal))) {
          inputVal = inputVal.replace(/\D/g, '');
        }
        if (inputVal.length > maxNum) {
          inputVal = inputVal.slice(0, maxNum);
        }
        e.target.value = inputVal;
        if (e.target.value.length !== 0) {
          inputs[i + 1].focus();
        }
      });
      inputs[i].addEventListener('keydown', (e) => {
        if (e.key === 'Backspace') {
          inputs[i].value = '';
          inputs[i - 1].focus();
        }
      });
    }
  }

  useEffect(() => {
    OTPInput();
  }, []);
  if (visible) {
    return (
      <>
        {step === 0 ? (
          <div className="bg-ghost-white rounded d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 py-22px px-20px mb-4">
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3">
              <div className="bg-white rounded d-flex align-items-center justify-content-center w-45px h-45px">
                <img src="/svg/icons/swap-gradient.svg" alt="" />
              </div>
              <p className="mb-0">
                <span className="fs-14px fw-medium">Migration request:</span>
                You have an Account Transfer Acceptance Request. Please confirm or cancel request.
                The request will be expires in <span className="fs-14px fw-medium">08:00:00</span>
                hrs.
              </p>
            </div>
            <div className="d-flex gap-3">
              <ModalButton
                className="btn-black text-white ws-nowrap"
                id="commMigrateAcceptanceRequest"
                btnText=" Yes, confirm"
              />
              <button
                type="button"
                className="btn btn-outline-black bg-white-hover bg-white-active text-black border border-gray-blue ws-nowrap"
                onClick={() => {
                  setVisible(false);
                }}
              >
                No, Dismiss
              </button>
            </div>
          </div>
        ) : null}
        {step === 1 ? (
          <div className="bg-ghost-white rounded d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 py-22px px-20px mb-4">
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3">
              <div className="bg-white rounded d-flex align-items-center justify-content-center w-45px h-45px">
                <img src="/svg/icons/swap-gradient.svg" alt="" />
              </div>
              <p className="mb-0">
                <span className="fs-14px fw-medium">Migration request:</span>
                The account will be Transfer in a few minutes.
              </p>
            </div>
            <div className="d-flex flex-column gap-3 col-12 col-md-3">
              <div className="d-flex justify-content-between gap-5">
                <p className="text-primary mb-0">Migrating account</p>
                <p className="mb-0">60%</p>
              </div>
              <ProgressBar height="8px" percent="80" />
            </div>
          </div>
        ) : null}

        <Modal width="535px" id="accountMigrationAcceptance">
          <div className="d-flex justify-content-between">
            <p className="fs-17px text-primary fw-medium mb-24px">Confirm Migration Acceptance</p>
            <ModalClose />
          </div>
          <p className="text-primary mb-5">
            Please enter the <span className="fw-medium"> 4-digit OTP</span> sent to your email
            address to confirm migration
          </p>
          <div id="otp" className="inputs d-flex flex-row justify-content-center mb-4">
            <input
              className="m-2 text-center form-control rounded bg-white border-gray w-40px h-40px"
              type="tel"
              id="first"
              maxLength="1"
              // autoFocus
            />
            <input
              className="m-2 text-center form-control rounded bg-white border-gray w-40px h-40px"
              type="tel"
              id="second"
              maxLength="1"
            />
            <input
              className="m-2 text-center form-control rounded bg-white border-gray w-40px h-40px"
              type="tel"
              id="third"
              maxLength="1"
            />
            <input
              className="m-2 text-center form-control rounded bg-white border-gray w-40px h-40px"
              type="tel"
              id="fourth"
              maxLength="1"
            />
          </div>
          <WarningBadge
            title="Once you migration confirmed an email with an OTP will be send to the destination organization and the migration process will be initiated once request accepted confirmed by the destination organization with the OTP provided."
            pill={false}
            icon="/svg/icons/info-orange.svg"
            className="text-orange-600 fw-normal"
          />
          <div className="d-flex justify-content-end justify-content-md-center gap-3 mt-5">
            <button
              className="btn btn-black fw-semibold"
              type="button"
              data-bs-dismiss="modal"
              onClick={() => setStep(1)}
            >
              Confirm
            </button>
            <button
              className="btn btn-outline-black border-black fw-semibold"
              type="button"
              data-bs-dismiss="modal"
            >
              Cancel
            </button>
          </div>
        </Modal>
        <Modal width="976px" id="commMigrateAcceptanceRequest">
          <div className="d-flex justify-content-between mt-3">
            <p className="fs-17px text-primary fw-medium mb-24px">
              Comm Migration Acceptance Request
            </p>
            <ModalClose className="p-3" />
          </div>
          <div className="d-flex flex-column flex-xl-row justify-content-between gap-4 gap-xl-98px">
            <div>
              <p className="mb-2 fs-14px fw-medium text-dark">Organization ID</p>
              <p className="mb-3 text-secondary">
                The source Organization from where the Migration is initiated
              </p>
              <div className="mb-4 text-blue-badge">ABC International Pvt ltd.</div>
              <p className="mb-2 fs-14px fw-medium text-dark">Organization ID</p>
              <p className="mb-3 text-secondary">
                The source Organization from where the Migration is initiated
              </p>
              <div className="mb-4 text-blue-badge">ABC International Pvt ltd.</div>
              <p className="mb-2 fw-medium text-primary">License Associated</p>
              <p className="mb-3 text-secondary">
                All products associated with the account will be migrated.
              </p>
              <div className="mb-4 rounded d-flex flex-column flex-md-row justify-content-between gap-48px bg-ghost-white p-20px">
                <ProductLicenseAssociated product="chat" />
                <ProductLicenseAssociated product="voice" />
                <ProductLicenseAssociated product="support" />
              </div>

              <div className="gap-3 mb-4 d-flex">
                <ModalButton
                  className="btn-black fw-medium"
                  id="accountMigrationAcceptance"
                  btnText="Accept Migration"
                />
                <button
                  className="border btn btn-outline-black fw-medium border-gray-blue"
                  type="button"
                  data-bs-dismiss="modal"
                >
                  Deny
                </button>
              </div>
              <p className="text-primary">
                By clicking You are accept the gsoftcomm{' '}
                <a href="/" className="text-blue-active">
                  Terms of Service
                </a>{' '}
                and
                <a href="/" className="text-blue-active">
                  {' '}
                  Privacy Policy.
                </a>
              </p>
            </div>
            <CommMigrationDetails />
          </div>
        </Modal>
      </>
    );
  }
}

export default MigrationRequest;
