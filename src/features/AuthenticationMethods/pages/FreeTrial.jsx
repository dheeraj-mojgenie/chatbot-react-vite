import React, { useState } from 'react';
import LayoutWithoutMenu from '../components/LayoutWithoutMenu';
import FreeTrailBanner from '../components/FreeTrailBanner';
import CommVoiceFreeTrail from '../components/CommVoiceFreeTrail';
import FreeTrialFinal from '../components/FreeTrialFinal';

function FreeTrial() {
  const [loader, setLoader] = useState(false);

  return (
    <LayoutWithoutMenu title="Login" favIcon="/favicon.svg">
      <main className={`h-auto ${loader ? 'd-none' : ''}`}>
        <div className="d-flex col-12 h-100">
          <FreeTrailBanner
            background="comm-chat"
            logo="sign-up-comm-chat.svg"
            application="Comm Chat"
            welcomeNote="Lets start, Comm Chat"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis fringilla justo et consectetur pellentesque. Suspendisse sit amet odio luctus, finibus massa ut, vehicula orci."
            title="Multichannel real time conversations"
          />
          <div className="col-md-12 col-lg-6">
            <CommVoiceFreeTrail
              background="comm-chat"
              setLoader={setLoader}
            />
          </div>
        </div>
      </main>
      {loader && <FreeTrialFinal />}
    </LayoutWithoutMenu>
  );
}
export default FreeTrial;
