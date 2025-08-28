import React from 'react';

function ProductsListingTenant({ logo, name, desc, onClick }) {
  return (
    <div
      role="button"
      className="bg-white shadow-6 rounded mt-3 p-3 product-box "
      onClick={onClick}
    >
      <div className="d-flex align-items-center gap-3">
        <div className="d-flex gap-2 align-items-center">
          <div>
            <img width="35" height="35" src={logo} alt="" />
          </div>
        </div>

        <div className="d-flex flex-column gap-1">
          <div className="text-primary fw-500 mt-0">{name}</div>
        </div>
      </div>
      <div className="mt-2">
        <div className="text-secondary">
          {desc}{' '}
          <a className="fs-12" href="#/" onClick={(e) => e.preventDefault()}>
            Know more
          </a>
        </div>

        <div className="mt-3">
          <a href="#/" className="fw-500" onClick={(e) => e.preventDefault()}>
            Start your 15 days free trial
          </a>
          <img src="/assets/right-arrows.svg" alt="" />
        </div>
      </div>
    </div>
  );
}

export default ProductsListingTenant;
