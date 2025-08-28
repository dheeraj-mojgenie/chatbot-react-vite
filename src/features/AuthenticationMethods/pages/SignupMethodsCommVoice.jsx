import React from 'react';

import LayoutWithoutMenu from '../components/LayoutWithoutMenu';
import SignUpBanner from '../components/SignUpBanner';
import SignUp from '../components/SignUp';

function SignupMethodsCommVoice() {
  return (
    <LayoutWithoutMenu title="Login" favIcon="/assets/favIcons/favicon-voice.ico">
      <main className="h-auto">
        <div className="d-flex col-12 h-100">
          <SignUpBanner
            background="comm-voice"
            logo="sign-up-comm-voice.svg"
            application="Comm Voice"
            description="Lorem Ipsum is simply dummy text of the printing and type setting industry."
            textColor="voice"
          />
          <SignUp
            logo="sign-up-comm-chat.svg"
            application="Comm Chat"
            signInPath="/login-methods/comm-voice/sign-in"
          />
        </div>
      </main>
    </LayoutWithoutMenu>
  );
}

export default SignupMethodsCommVoice;
