import React from 'react';
import LayoutWithoutMenu from '../components/LayoutWithoutMenu';
import SignUpBanner from '../components/SignUpBanner';
import SignUpWithout2FA from '../components/SignUpWithout2FA';

function SigninWithoutMethods() {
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
          <SignUpWithout2FA
            user="Steven Paul"
            logo="sign-up-comm-chat.svg"
            application="Comm Chat"
          />
        </div>
      </main>
    </LayoutWithoutMenu>
  );
}

export default SigninWithoutMethods;
