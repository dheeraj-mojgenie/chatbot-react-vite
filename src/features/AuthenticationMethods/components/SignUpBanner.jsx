import React from 'react';
import ButtonLogin from '../../../common/components/buttons/ButtonLogin';

function SignUpBanner({ background, logo, application, description, textColor }) {
  return (
    <div className={`d-none d-lg-block col-5 min-vh-100 bg-${background}`}>
      <div className="d-flex flex-column justify-content-between h-100 col-10 mx-auto my-auto">
        <div className="mt-5">
          <div className="d-flex col-12 gap-3 pb-4 mb-5 mt-5">
            <img src={`/assets/${logo}`} alt="" />
            <p className="text-white fw-bolder my-3 fs-18px">{application}</p>
          </div>
          <p className="col-12 text-white fw-light fs-30px pb-4 mb-4">{description}</p>
          <ButtonLogin text="Learn More" />
        </div>
        <div className="d-flex gap-5 mb-4">
          <a
            href="/#"
            className={`text-${textColor} fs-12px mb-4`}
            onClick={(e) => e.preventDefault()}
          >
            Contact Us
          </a>
          <a
            href="/#"
            className={`text-${textColor} fs-12px mb-4`}
            onClick={(e) => e.preventDefault()}
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  );
}

export default SignUpBanner;
