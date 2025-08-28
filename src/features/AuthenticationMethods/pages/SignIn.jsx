import React from 'react';
import { useParams } from 'react-router-dom';

import SigninMethodsCommChat from './SigninMethodsCommChat';
import SigninMethodsCommVoice from './SigninMethodsCommVoice';
import { isSuperAdminFunction } from '../../../common/helpers/utils';
import SigninMethodsAdmin from './SigninMethodsAdmin';

function SignIn() {
  const params = useParams();
  const isSuperAdmin = isSuperAdminFunction();

  if (isSuperAdmin) {
    return <SigninMethodsAdmin />;
  }
  if (!isSuperAdmin && params?.module === 'comm-chat') {
    return <SigninMethodsCommChat />;
  }
  if (!isSuperAdmin && params?.module === 'comm-voice') {
    return <SigninMethodsCommVoice />;
  }
}

export default SignIn;
