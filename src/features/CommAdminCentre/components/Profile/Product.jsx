import React from 'react';

function Product({ shadow, className, iconWidth, icon, title, status }) {
  return (
    <div
      className={`d-flex align-items-center rounded py-10px px-12px gap-2 cursor-pointer ${
        shadow ? 'shadow-1-hover bg-white-hover' : ''
      } ${className}`}
    >
      <div className="w-41px">
        <img style={{ width: `${iconWidth}px` }} src={icon} alt="" />
      </div>
      <div className="d-flex flex-column">
        <p className="fs-13px text-primary fw-medium mb-0">{title}</p>
        {status && <p className="fs-13px text-secondary mb-0">{status}</p>}
      </div>
    </div>
  );
}

export default Product;
