import React from 'react';

function ModalBody({ id, show, width, children }) {
  return (
    <div
      className={`modal fade ${show ? 'show' : ''}`}
      style={{ display: show ? 'block' : '' }}
      id={id}
      tabIndex="-1"
      aria-labelledby="exampleModalLabel"
      aria-hidden={!show}
    >
      <div className="modal-dialog" style={{ maxWidth: `${width}` }}>
        <div className="modal-content border shadow-1">
          <div className="modal-body p-23px">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default ModalBody;
