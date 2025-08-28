import React from 'react';

function FreeTrialFinal() {
  return (
    <main className="h-auto">
      <div className="min-vh-100 d-flex align-items-center justify-content-center p-5">
        <div>
          <div className="d-flex align-items-center justify-content-center gap-3 mb-5">
            <img src="/assets/sign-up-comm-chat.svg" alt="" />
            <h5 className="m-0 fs-18px fw-500 text-primary">Comm Chat</h5>
          </div>
          <h5 className="m-0 fs-24px text-primary fw-500 text-center">Finalizing your Comm Chat for the first use</h5>
          <p className="fs-13px text-secondary mt-3 text-center">We are working on your account configurations to start using our services.</p>
          <div className="my-5 text-center">
            <img className="sign-loader" src="/svg/icons/sign-up-loading.svg" alt="" />
          </div>
          <p className="fs-13px text-secondary text-center m-0">You will be bring to our portal once the set up is complete.</p>
        </div>
      </div>
    </main>
  );
}

export default FreeTrialFinal;
