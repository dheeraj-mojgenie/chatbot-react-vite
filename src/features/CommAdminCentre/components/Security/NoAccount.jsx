import React from 'react';
import { Link } from 'react-router-dom';
// import UnlinkAccount from './UnlikAccount';
// import LinkAccounts from './LinkAccounts';

function NoAccount({ hideTitle, title, itemId, setLinkAccountOffCanvas }) {
  return (
    <>
      <div className="bg-white shadow-6 rounded px-4 py-5 w-100 d-flex flex-column align-items-center gap-0">
        {!hideTitle ? (
          <p className="text-primary fw-medium align-self-start fs-15px mb-1">Accounts</p>
        ) : (
          ''
        )}
        <div className="mb-4">
          <img width={70} height={70} src="/svg/icons/human-cogwheel-graphs.svg" alt="" />
        </div>
        <p className="text-primary fw-medium fs-15px mb-3 max-w-345px text-center">
          No accounts were liked to this policy
        </p>
        <p className="mb-4 fs-13px max-w-345px text-center">
          You can link account by clicking{' '}
          <Link className=" me-1" to="/">
            here
          </Link>
          or click on the
          <span className="fw-medium"> Link account </span>
          button
        </p>
        <button
          type="button"
          className="btn bg-black bg-blue-active-hover text-white fw-medium fs-14px py-2 px-3"
          // data-bs-toggle="offcanvas"
          // data-bs-target="#offcanvasRightLinkAccount"
          // aria-controls="offcanvasRightLinkAccount"
          onClick={() => {
            setLinkAccountOffCanvas({
              policyName: title,
              currentPolicyId: parseInt(itemId, 10),
              isVisible: true,
            });
          }}
        >
          Link account
        </button>
      </div>
      {/* <UnlinkAccount /> */}
      {/* <LinkAccounts btnClick={btnClick} /> */}
    </>
  );
}

export default NoAccount;
