/* eslint-disable react/no-danger */
import React from 'react';
import '../../../styles/google-login-style.css';

function GoogleLogin({ htmlContent }) {
  return (
    <>
      <div className="google-wrap">
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </div>
      <div className="modal-backdrop show" />
    </>
  );
}

export default GoogleLogin;
