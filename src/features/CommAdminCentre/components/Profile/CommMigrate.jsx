import React, { useEffect } from 'react';
import ModalButton from '../../../../common/components/modals/ModalButton';
import Modal from '../../../../common/components/modals/Modal';
import ModalClose from '../../../../common/components/modals/ModalClose';
import WarningBadge from '../../../../common/components/badges/WarningBadge';
import ProductLicenseAssociated from './ProductLicenseAssociated';
import CommMigrationDetails from './CommMigrationDetails';

function CommMigrate() {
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
  return (
    <>
      <div className="rounded bg-white d-flex flex-column flex-sm-row align-items-center justify-content-between gap-18px w-100 py-23px px-25px">
        <p className="text-primary mb-0">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ultrices ac ipsum sit amet
          hendrerit. Suspendisse sed accumsan velit, et porttitor libero
        </p>
        <div
          type="button"
          className="btn btn-outline-blue-active bg-white-hover w-sm-auto w-100 gap-2 d-flex align-items-center justify-content-center"
          href="/"
        >
          <img
            className="d-none d-sm-block"
            width="20"
            height="20"
            src="/svg/icons/swap.svg"
            alt=""
          />
          <ModalButton
            id="commMigrate"
            btnText="Comm Migrate"
            className="text-blue-active bg-white-hover w-max-content"
          />
        </div>
      </div>
      <Modal width="976px" id="commMigrate">
        <div className="d-flex justify-content-between mt-3">
          <p className="fs-17px text-primary fw-medium mb-24px">Comm Migration</p>
          <ModalClose />
        </div>
        <div className="d-flex flex-column flex-lg-row justify-content-between gap-26px gap-lg-98px">
          <div>
            <p className="mb-2 fs-14px fw-medium text-dark">Select Account</p>
            <p className="mb-3 text-secondary">
              The source account from which the migration has to be done
            </p>

            <select
              className="mb-4 bg-white form-select form-select-lg border-gray text-dark fs-13px"
              aria-label=".form-select-lg example"
            >
              <option defaultValue>abcinternational.comm.com</option>
              <option value="1">One</option>
              <option value="2">Two</option>
              <option value="3">Three</option>
            </select>
            <div className="mb-24px">
              <WarningBadge
                title="Migration is not allowed from a trial account"
                pill="false"
                icon="/svg/icons/info-orange.svg"
                className="text-orange-600"
              />
            </div>
            <p className="mb-2 fw-medium text-primary">License Associated</p>
            <p className="mb-3 text-secondary">
              All products associated with the account will be migrated.
            </p>
            <div className="mb-4 rounded d-flex flex-column flex-md-row justify-content-between gap-26px gap-md-48px bg-ghost-white p-20px">
              <ProductLicenseAssociated product="chat" />
              <ProductLicenseAssociated product="voice" />
              <ProductLicenseAssociated product="support" />
            </div>
            <p className="mb-2 fw-medium text-primary">Destination Organization</p>
            <p className="mb-3 text-secondary">
              The destination Organization to which the migration has to be done
            </p>
            <input
              type="text"
              className="bg-white form-control border-gray mb-38px"
              id="domain"
              placeholder="xyzcorporation.gsoftcomm.com"
            />
            <div className="gap-3 mb-4 d-flex">
              <ModalButton
                className="btn-black fw-medium"
                id="confirmAccountMigration"
                btnText="Migrate Account"
              />
              <button
                className="border btn btn-outline-black fw-medium border-gray-blue"
                type="button"
                data-bs-dismiss="modal"
              >
                Cancel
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
      <Modal width="535px" id="confirmAccountMigration">
        <div className="d-flex justify-content-between">
          <p className="fs-17px text-primary fw-medium mb-24px">Comm Migration</p>
          <ModalClose />
        </div>
        <p className="mb-5 text-primary">
          Please enter the <span className="fw-medium"> 4-digit OTP</span> sent to your email
          address to confirm migration
        </p>
        <div id="otp" className="flex-row mb-4 inputs d-flex justify-content-center">
          <input
            className="m-2 text-center bg-white rounded form-control border-gray w-40px h-40px"
            type="text"
            id="first"
            maxLength="1"
          />
          <input
            className="m-2 text-center bg-white rounded form-control border-gray w-40px h-40px"
            type="text"
            id="second"
            maxLength="1"
          />
          <input
            className="m-2 text-center bg-white rounded form-control border-gray w-40px h-40px"
            type="text"
            id="third"
            maxLength="1"
          />
          <input
            className="m-2 text-center bg-white rounded form-control border-gray w-40px h-40px"
            type="text"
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
        <div className="gap-3 mt-5 d-flex justify-content-center">
          <button className="btn btn-black fw-semibold" type="button" data-bs-dismiss="modal">
            Confirm
          </button>
          <button
            className="border-black btn btn-outline-black fw-semibold"
            type="button"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
        </div>
      </Modal>
    </>
  );
}

export default CommMigrate;
