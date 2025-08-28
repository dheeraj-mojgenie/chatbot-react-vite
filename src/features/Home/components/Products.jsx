import React from 'react';

import CircularProgressBlue from '../../../common/components/forms/CircularProgressBlue';

function Products({ option, logo, productName, link, plan, onClick }) {
  return (
    <div
      role="button"
      className="product-box d-flex align-items-center justify-content-center bg-white shadow-6 rounded p-3"
    >
      <div className="d-flex gap-3">
        <div>
          <img src={logo} alt="comm voice" />
        </div>
        <div
          className="d-flex align-items-start justify-content-start flex-column gap-1"
          onClick={onClick}
        >
          <div className="text-primary fw-500">{productName}</div>
          <a className="fw-500" href="/#" onClick={(e) => e.preventDefault()}>
            <span>
              {link}
              &nbsp;
              <img src="/assets/right-arrows.svg" alt="" />
            </span>
          </a>
        </div>
      </div>
      <div className="ms-auto d-flex align-items-end justify-content-end flex-column gap-2">
        {option === 0 ? (
          <div>
            <span className=" px-1 px-lg-2 py-1 text-blueberry bg-tropical-blue rounded">
              Plan: <span className="fw-500">Enterprise</span>
            </span>
          </div>
        ) : null}
        {option === 1 ? (
          <div>
            {' '}
            <CircularProgressBlue value="12" dataPercentage="30" />{' '}
          </div>
        ) : null}

        <div>
          <a href="/#" onClick={(e) => e.preventDefault()}>
            {plan}
          </a>
        </div>
      </div>
    </div>
  );
}

export default Products;
