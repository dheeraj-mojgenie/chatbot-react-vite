import React from 'react';

function MobileBackButton({ onMobileView, setOnMobileView }) {
  return (
    <div>
      <a
        id="backBtn"
        className="text-dark ms-2 d-flex d-lg-none d-sm-block fw-medium"
        href="/#"
        onClick={(e) => {
          e.preventDefault();
          setOnMobileView({ ...onMobileView, panelLeft: true, chatExpand: false });
        }}
      >
        <img src="/assets/left-arrow-black.svg" alt="" />
      </a>
    </div>
  );
}

export default MobileBackButton;
