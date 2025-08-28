import React, { useState } from 'react';
import Select from '../../../../common/components/forms/SelectBox';

function TwoFactorAuthPolicy() {
  const [active, setActive] = useState(true);
  return (
    <>
      <p className="text-secondary mb-4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce porta lectus et malesuada
        semper. Phasellus feugiat pulvinar felis, mollis tincidunt lectus mattis in.
      </p>
      <div className="form-switch form-check-reverse cursor-pointer d-flex justify-content-start gap-2 mb-4">
        <label className="form-check-label" htmlFor="flexSwitchCheckReverse">
          Enable 2FA
        </label>
        <input
          className="form-check-input mx-0"
          type="checkbox"
          id="flexSwitchCheckReverse"
          onInput={(e) => {
            setActive(!e.target.checked);
          }}
        />
      </div>
      <Select
        disabled={active}
        label="Enable 2FA for"
        value="Some of the users"
        id=""
        onchange={() => {}}
      />
      <p className="text-primary my-4">Select users (2 users selected)</p>
      <div className="d-flex gap-1 rounded p-1 border border-gray mb-4">
        <div
          className="alert alert-white-azurish alert-dismissible mb-0 py-2 pe-0 d-flex align-items-center fade show"
          role="alert"
        >
          James Watson
          <button
            style={{ backgroundImage: 'url(/svg/icons/close-secondary.svg)' }}
            type="button"
            className="btn-close py-2 position-static"
            data-bs-dismiss="alert"
            aria-label="Close"
          />
        </div>
        <div
          className="alert alert-white-azurish alert-dismissible mb-0 py-2 pe-0 d-flex align-items-center fade show"
          role="alert"
        >
          Kevin Broad
          <button
            style={{ backgroundImage: 'url(/svg/icons/close-secondary.svg)' }}
            type="button"
            className="btn-close py-2 position-static"
            data-bs-dismiss="alert"
            aria-label="Close"
          />
        </div>
      </div>
    </>
  );
}

export default TwoFactorAuthPolicy;
