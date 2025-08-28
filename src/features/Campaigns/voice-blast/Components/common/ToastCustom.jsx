/* eslint-disable react/jsx-no-useless-fragment */
import React, { useEffect, useState } from 'react';
import '../../../../../styles/scss/components/custom-toast.scss';

function ToastCustom({ message, success = false, error = false }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (success || error) {
      setIsVisible(true);
      setTimeout(() => {
        setIsVisible(false);
      }, 5500);
    }
  }, [message, success, error]);

  return (
    <div
      className={`custom-toast-outer d-flex align-items-center justify-content-center ${
        isVisible ? 'show' : ''
      }`}
    >
      <div className="d-flex align-items-center justify-content-between gap-3 toast-wrapper rounded ">
        <div className="d-flex align-items-center gap-3">
          <img src="/custom-toast/success.svg" alt="" />
          <p className="m-0 toast-msg fw-medium fs-13px">{message}</p>
        </div>

        <div className="toast-close cursor-pointer">
          <img height="14px" src="/custom-toast/X.svg" alt="" />
        </div>
      </div>
    </div>
  );
}

export default ToastCustom;
