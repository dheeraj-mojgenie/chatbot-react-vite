import React from 'react';

function ProductsListing({ logo, name, desc }) {
  return (
    <div role="button" className="bg-white shadow-6 rounded mt-3 p-3 product-box">
      <div className="d-flex gap-2 align-items-center">
        <div>
          <img width="30" height="30" src={logo} alt="" />
        </div>
        <div className="text-primary fw-500">{name}</div>
      </div>

      <div className="d-flex flex-column gap-2 mt-2">
        <div className="text-secondary">
          {desc}{' '}
          <a className="fs-12" href="/#" onClick={(e) => e.preventDefault()}>
            Know more
          </a>
        </div>

        <div className="mt-3">
          <a href="/#" onClick={(e) => e.preventDefault()} className="fw-500">
            Start your 15 days free trial
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProductsListing;
