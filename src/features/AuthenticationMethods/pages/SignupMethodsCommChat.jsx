import React from 'react';

import LayoutWithoutMenu from '../components/LayoutWithoutMenu';
import SignUpBanner from '../components/SignUpBanner';
import SignUp from '../components/SignUp';

function SignupMethodsCommChat() {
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
          <SignUp
            logo="sign-up-comm-chat.svg"
            application="Comm Chat"
            signInPath="/login-methods/comm-chat/sign-in"
          />
        </div>
      </main>
    </LayoutWithoutMenu>
  );
}

export default SignupMethodsCommChat;
