import React from 'react';
import AccordionCustom from '../../../../common/components/common/AccordionCustom';
import PasswordPolicy from './PasswordPolicy';
// import TwoFactorAuthPolicy from './TwoFactorAuthPolicy';

function ManagePolicyOffCanvas() {
  return (
    <div
      className="offcanvas offcanvas-end offcanvas-md-start overflow-auto w-md-542px pe-2 ps-2 top-0 top-lg-20px bottom-0 bottom-lg-20px rounded bg-white border-0"
      data-bs-scroll="true"
      tabIndex="-1"
      id="offcanvasExample"
      aria-labelledby="offcanvasExampleLabel"
    >
      <div className="offcanvas-header px-4 pt-4 pb-0">
        <p
          className="offcanvas-title text-primary fs-15px fw-medium mb-0"
          id="offcanvasExampleLabel"
        >
          Manage Policy
        </p>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>
      <div className="offcanvas-body overflow-visible px-2 px-lg-4 py-2 py-lg-4">
        <div className="text-secondary fs-13px mb-4">
          Some text as placeholder. In real life you can have the elements you have chosen. Like,
          text, images, lists, etc.
        </div>
        <div className="d-flex flex-column gap-3">
          <AccordionCustom
            id="passwordPolicyOffCanvas"
            collapseId="passwordPolicyOffCanvasCollapse"
            collapseTarget="#passwordPolicyOffCanvasCollapse"
            image="/svg/icons/auth-gradient.svg"
            title="Password Policy"
            parent="#passwordPolicyOffCanvas"
            accordionArrow="/svg/icons/arrow-up.svg"
          >
            <PasswordPolicy />
          </AccordionCustom>
          {/* <AccordionCustom
            id="passwordPolicyOffCanvas2"
            collapseId="passwordPolicyOffCanvasCollapse2"
            collapseTarget="#passwordPolicyOffCanvasCollapse2"
            image="/svg/icons/lock-gradient.svg"
            title="2FA Policy"
            parent="passwordPolicyOffCanvas2"
            status="disabled"
          >
            <TwoFactorAuthPolicy />
          </AccordionCustom> */}
          <div className="d-flex gap-3 mt-4" id="toastPlacementBtn1">
            <button
              type="button"
              className="btn btn-black fw-medium fs-14px px-4"
              data-bs-dismiss="offcanvas"
            >
              Save
            </button>
            <button
              type="button"
              className="btn btn-outline-black border fw-medium fs-14px px-4"
              data-bs-dismiss="offcanvas"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManagePolicyOffCanvas;
