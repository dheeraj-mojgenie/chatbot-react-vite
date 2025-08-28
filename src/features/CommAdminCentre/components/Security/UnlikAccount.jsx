import React, { useState } from 'react';

function UnlinkAccount({ actionKey, action }) {
  const [key, setKey] = useState('');

  return (
    <div
      className="modal fade"
      id="exampleModalUnlinkAccount"
      // tabIndex="-1"
      aria-labelledby="exampleModalUnlinkAccountLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog shadow-6">
        <div className="modal-content border-0">
          <div className="modal-body p-3 p-md-5">
            <div className="d-flex justify-content-between">
              <p className="text-primary fw-medium fs-16px mb-4">Unlink account</p>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => {
                  setKey('');
                }}
              />
            </div>
            <p className="text-primary fs-13px mb-5">
              This action will <span className="fw-medium"> Unlink </span> accounts from the custom
              policy <span className="fw-medium"> Custom Policy 1 </span>
            </p>
            <p className="text-primary fs-13px mb-2">
              To confirm this action please type <span className="fw-medium"> “Unlink”</span>
            </p>
            <input
              className="rounded border-gray border h-38px w-100 mb-5"
              type="text"
              placeholder="Type “Unlink”"
              value={key}
              onChange={(e) => {
                setKey(e?.target?.value);
              }}
            />
            <div className="d-flex align-items-center justify-content-center gap-4">
              <button
                type="button"
                data-bs-dismiss="modal"
                className="btn bg-black text-white fw-medium"
                disabled={key.toLowerCase() !== actionKey}
                onClick={() => {
                  setKey('');
                  action();
                }}
              >
                Unlink
              </button>
              <button
                type="button"
                data-bs-dismiss="modal"
                aria-label="Close"
                className="btn bg-white border border-gray text-black fw-medium"
                onClick={() => {
                  setKey('');
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UnlinkAccount;
