import React from 'react';

function CustomModal({ show, width, children }) {
  return (
    <>
      <div
        className={`modal modal-lg fade ${show ? 'show' : 'd-none'}`}
        tabIndex="-1"
        style={{ display: show ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: width }}>
          <div className="modal-content modal-dialog-scrollable border-0 p-16px p-md-35px p-sm-16px">
            {children}
          </div>
        </div>
      </div>
      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default CustomModal;
