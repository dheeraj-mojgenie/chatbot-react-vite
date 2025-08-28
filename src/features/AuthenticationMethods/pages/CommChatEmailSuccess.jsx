import React, { useEffect, useState } from 'react';
import SignUpBanner from '../components/SignUpBanner';
import LayoutWithoutMenu from '../components/LayoutWithoutMenu';
import { clearLocalStorage, getDataFromLS } from '../../../common/helpers/utils';

function CommChatEmailSuccess() {
  const [domainNames, setDomainNames] = useState({
    accountDomain: '',
    organizationDomain: '',
    accountDomainLabel: '',
  });
  const handleRedirectToCommChat = () => {
    clearLocalStorage();
    window.location.href = `${domainNames?.accountDomain}/app/login-methods/comm-chat/sign-in`;
  };

  useEffect(() => {
    setDomainNames({
      accountDomain: getDataFromLS('organization-registration')?.data?.attributes?.account_domain,
      organizationDomain: getDataFromLS('organization-registration')?.data?.attributes
        ?.organization_domain,
      accountDomainLabel: getDataFromLS(
        'organization-registration'
      )?.data?.attributes?.account_domain.replace(/^https:\/\/|http:\/\//, ''),
    });
  }, []);

  return (
    <LayoutWithoutMenu title="Login" favIcon="/favicon.svg">
      <main className="h-auto">
        <div className="d-flex col-12 h-100">
          <SignUpBanner
            background="comm-chat"
            logo="sign-up-comm-chat.svg"
            application="Comm Chat"
            description="Lorem Ipsum is simply dummy text of the printing and type setting industry."
            textColor="pink"
          />
          <div className="col-10 col-lg-5 h-100 mx-auto pt-5 login-outer">
            <div className="d-flex align-items-center col-12 gap-3 pb-4 mb-2 mt-2 d-block d-lg-none">
              <img alt="" className="mobile-logo" src="/assets/sign-up-comm-chat.svg" />
              <p className="text-primary fw-bolder my-3 fs-18px">Comm Chat</p>
            </div>
            <div id="registrationSuccess" className="m-auto pt-0 pt-lg-5 ">
              <p className="text-primary fs-20px fw-semibold mb-3 mt-4">
                Thank you for registering with Gsoftcomm!
              </p>
              <p className="text-secondary fs-13px mb-4">
                We are working on your account configurations to start using our services.
              </p>
              <div className="mt-5 p-4 rounded-2 account-wrap">
                <p className="text-primary mb-0 ">
                  Your comm chat account will be:
                  <a
                    className="text-blue-active fw-medium ps-2"
                    href="/#"
                    onClick={(e) => e.preventDefault()}
                  >
                    <img className="pe-2" src="/assets/globe.svg" alt="" />
                    {domainNames?.accountDomainLabel?.replace(/"/g, '')}
                  </a>{' '}
                </p>
              </div>
              <div className="mt-5">
                <div className="d-flex">
                  {' '}
                  <a
                    href="/team-inbox"
                    id="commChatBtn"
                    className="login-btn btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                    onClick={(e) => {
                      e.preventDefault();
                      handleRedirectToCommChat();
                    }}
                  >
                    Start Comm Chat
                  </a>
                </div>
              </div>
              <div className="mt-5">
                <p className="text-primary">
                  You will be bring to your <span className="fw-medium">Comm Chat</span> portal.
                  Lets start.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </LayoutWithoutMenu>
  );
}

export default CommChatEmailSuccess;
