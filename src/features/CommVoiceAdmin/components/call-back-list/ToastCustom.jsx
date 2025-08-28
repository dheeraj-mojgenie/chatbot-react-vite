import React, { useEffect, useState } from 'react';
import '../../../../styles/scss/components/custom-toast.scss';

function ToastCustom({ isVisible = false, message = '', onClose, statusCode = '' }) {
  const [visible, setVisible] = useState(false);

  // useEffect(() => {
  //   const toastClose = document.querySelectorAll('.toast-close');
  //   const toastButton = document.querySelector(`#${btnId}`);
  //   const toastMessage = document.querySelector(`#${id}`);

  //   toastClose.forEach((item) => {
  //     item.addEventListener('click', function () {
  //       this.parentElement.parentElement.classList.remove('show');
  //     });
  //   });

  //   toastButton?.addEventListener('click', () => {
  //     toastMessage.classList.add('show');

  //     setTimeout(() => {
  //       toastMessage.classList.remove('show');
  //     }, 5500);
  //   });
  // });

  useEffect(() => {
    setVisible(isVisible);
  }, [isVisible]);

  const handleClose = () => {
    setVisible(false);
    onClose();
  };

  if (visible) {
    return (
      <div className="custom-toast-outer d-flex align-items-center justify-content-center show">
        <div className="d-flex align-items-center justify-content-between gap-3 toast-wrapper rounded">
          <div className="d-flex align-items-center gap-3">
            <img src="/custom-toast/success.svg" alt="" />
            <p
              className="m-0 toast-msg fw-medium fs-13px"
              style={{ color: statusCode === 'error' ? 'red' : 'green' }}
            >
              {message}
            </p>
          </div>

          <div className="toast-close cursor-pointer" onClick={handleClose}>
            <img height="14px" src="/custom-toast/X.svg" alt="" />
          </div>
        </div>
      </div>
    );
  }
  return null;
}

export default ToastCustom;
