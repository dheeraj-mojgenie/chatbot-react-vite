import React from 'react';

function LauncherBtnSupport({ active, setActiveLauncherButton, id, img }) {
  return (
    <div
      role="button"
      className={`border launcher-btn-support justify-content-center align-items-center common-hover rounded-circle d-flex  ${
        active === true && 'common-hover-active'
      }`}
      onClick={() => {
        setActiveLauncherButton(id);
      }}
    >
      <img src={img} alt="" />
    </div>
  );
}

export default LauncherBtnSupport;
