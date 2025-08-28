import React from 'react';

function CollpaseRight({ setIsRightSectionCollapsed, isRightSectionCollapsed }) {
  return (
    <>
      <div
        className={`ms-3 collapseicon-right ${
          isRightSectionCollapsed === false ? 'd-lg-block' : 'd-none'
        }`}
      >
        <a
          id="collapse-right"
          href="/#"
          onClick={(e) => {
            e.preventDefault();
            setIsRightSectionCollapsed(true);
          }}
          data-bs-toggle="tooltip"
          data-bs-title="Collapse infopanel"
          data-bs-placement="right"
          // data-bs-custom-className="custom-tooltip"
        >
          <img src="/assets/preview.svg" alt="" />
        </a>
      </div>
      <div
        id="expand-left"
        className={`collapseicon-right ${isRightSectionCollapsed === true ? '' : 'd-none'}`}
      >
        <a
          href="/#"
          onClick={(e) => {
            e.preventDefault();
            setIsRightSectionCollapsed(false);
          }}
        >
          <img src="/assets/right-nav.svg" alt="" />
        </a>
      </div>
    </>
  );
}

export default CollpaseRight;
