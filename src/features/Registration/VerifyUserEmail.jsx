import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { handleKeyPressForNumber, setDataToLS } from '../../common/helpers/utils';
import { handleVerifyUserEmail } from '../../common/api-collection/registration';

function VerifyUserEmail() {
  const params = useParams();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSubmit = () => {
    setIsLoading(true);

    const data = {
      id: params.id,
      organization_id: params.organizationId,
      otp,
    };

    handleVerifyUserEmail(data)
      .then((response) => {
        setDataToLS(response);
        navigate('/landing-page');
      })
      .catch(() => {
        alert('failed to verify');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100">
        <div className="row justify-content-center align-items-center h-100">
          <div className="col-12 col-lg-9 col-xl-7">
            <div
              className="card shadow-2-strong card-registration"
              style={{ borderRadius: '15px' }}
            >
              <div className="card-body p-4 p-md-5">
                <h3 className=" pb-md-0 mb-md-4">Email Verification</h3>

                <form
                  style={{ marginTop: '20px' }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                >
                  <div className="row">
                    <div className="col-md-6 mb-4 d-flex align-items-center">
                      <div className="form-outline datepicker w-100">
                        <label htmlFor="birthdayDate" className="form-label">
                          Enter OTP
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          id="birthdayDate"
                          onKeyPress={handleKeyPressForNumber}
                          onChange={(e) => {
                            setOtp(e.target.value);
                          }}
                          autoComplete="off"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-2">
                    <input
                      className="btn btn-primary btn-lg"
                      type="submit"
                      disabled={isLoading}
                      value="Verify"
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VerifyUserEmail;
