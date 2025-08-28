import React from 'react';
import CircularProgressGreen from './CircularProgressGreen';

function Products({ option, logo, productName, link, plan, onClick }) {
  return (
    <div
      role="button"
      className="product-box d-flex align-items-center justify-content-center bg-white shadow-6 rounded p-4"
      onClick={onClick}
    >
      <div className="d-flex gap-3">
        <div>
          <img src={logo} alt="comm voice" />
        </div>
        <div className="d-flex align-items-start justify-content-start flex-column gap-1">
          <div className="text-primary fw-500">{productName}</div>
          <a className="fw-500" href="#/">
            <a href="#/">
              {link} <img src="/assets/right-arrows.svg" alt="" />
            </a>
          </a>
        </div>
      </div>
      <div className="ms-auto d-flex align-items-end justify-content-end flex-column gap-2">
        {option === 0 ? (
          <div>
            <span className=" px-1 px-lg-2 py-1 text-blueberry bg-light-hey-yellow rounded fs-12px">
              Plan: <span className="fw-500">Enterprise</span>
            </span>
          </div>
        ) : null}
        {option === 1 ? (
          <div>
            {' '}
            <CircularProgressGreen value="12" dataPercentage="100" />{' '}
          </div>
        ) : null}

        {option === 1 && (
          <div className="mt-n3">
            <a href="#/">{plan}</a>
          </div>
        )}

        {option === 0 && (
          <div className="">
            <a href="#/">{plan}</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
