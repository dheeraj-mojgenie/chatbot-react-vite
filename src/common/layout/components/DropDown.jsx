import React from 'react';

function DropDown() {
  return (
    <a
      id="switcher"
      href="/#"
      data-bs-toggle="offcanvas"
      data-bs-target="#offcanvasSwitcher"
      aria-controls="offcanvasSwitcher"
      className="d-block nav-link bg-transparent nav-logo py-3 d-flex align-items-center justify-content-center m-auto p-0 text-decoration-none overly-back"
      onClick={(e) => {
        e.preventDefault();
      }}
    >
      <div className="svg-switcher">
        <img src="/assets/header_switcher.svg" alt="" />
      </div>
    </a>
  );
}

export default DropDown;
