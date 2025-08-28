import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';

import LayoutWithoutMenu from '../components/LayoutWithoutMenu';
import SignUpBanner from '../components/SignUpBanner';
import { handleVerifyUserEmail } from '../../../common/api-collection/registration';
import { getDataFromLS, setDataToLS } from '../../../common/helpers/utils';
import EmailOTPVerification from '../components/EmailOTPVerification';
import ToastError from '../../../common/components/toast/ToastError';
import { ResendVerificationMail } from '../../../common/api-collection/AgentManagemant';

function CommChatEmailVerification() {
  const navigate = useNavigate();

  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });

  const { id, organizationId } = useParams();
  const [isDisabled, setDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [inputs, setInputs] = useState(['', '', '', '']);
  const [organizationRegistrationData, setOrganizationRegistrationData] = useState();
  const [normalizedData, setNormalizedData] = useState();

  useEffect(() => {
    const storedEmail = localStorage.getItem('signupData');
    setUserEmail(storedEmail);
    setOrganizationRegistrationData(getDataFromLS('organization-registration'));
  }, []);

  useEffect(() => {
    if (organizationRegistrationData?.data?.ownerId) {
      setNormalizedData(normalize(organizationRegistrationData));
    }
  }, [organizationRegistrationData]);

  useEffect(() => {
    setDisabled(inputs.some((input) => input === ''));
  }, [inputs]);

  const handleOTPInput = (value, index) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    setInputs((prevInputs) => {
      const newInputs = [...prevInputs];
      newInputs[index] = numericValue;
      return newInputs;
    });

    if (index < 3 && numericValue !== '') {
      document.getElementById(`otpInput${index + 2}`).focus();
    }

    if (value === '' && index > 0) {
      document.getElementById(`otpInput${index}`).focus();
    }
  };

  const onSubmit = () => {
    const enteredOtp = inputs.join('');
    setIsLoading(true);
    const data = { id, organization_id: organizationId, otp: enteredOtp };
    handleVerifyUserEmail(data)
      .then((response) => {
        setDataToLS(response);
        setInputs('');
        navigate('/login-methods/comm-chat/signup-success');
      })
      .catch((error) => {
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Something went wrong.',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.error?.message,
          });
        }
      })
      .finally(() => setIsLoading(false));
  };

  const handleResendOTP = () => {
    const data = {
      type: 'users',
      id: parseInt(organizationRegistrationData?.data?.ownerId, Number),
      attributes: {
        email:
          normalizedData?.owner[organizationRegistrationData?.data?.ownerId]?.attributes?.email,
      },
    };
    ResendVerificationMail(data?.id, data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Mail sent success',
        });
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while sending Mail!',
        });
      })
      .finally(() => {});
  };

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
          <EmailOTPVerification
            isLoading={isLoading}
            userEmail={userEmail?.replace(/"/g, '')}
            inputs={inputs}
            handleValue={handleOTPInput}
            onSubmit={onSubmit}
            isDisabled={isDisabled}
            handleResendOTP={handleResendOTP}
          />
        </div>
      </main>

      {toastAction.type === 'failed' && (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </LayoutWithoutMenu>
  );
}

export default CommChatEmailVerification;
