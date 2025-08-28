/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable indent */
import React from 'react';

const PRODUCTS = [
  { id: 1, name: 'Comm voice', value: 'comm-voice', disable: false },
  { id: 2, name: 'Comm chat', value: 'comm-chat', disable: true },
  { id: 3, name: 'Comm desk', value: 'comm-desk', disable: true },
  { id: 4, name: 'Comm campaign', value: 'comm-campaign', disable: true },
];

function ColumnOne({ planData, productIds = [] }) {
  const selectedProductIds = productIds.map((p) => parseInt(p.id, 10));
  return (
    <div>
      <label htmlFor="" className="fs-normal fs-13px mb-0">
        Plan Name
      </label>
      <div className="d-flex align-items-center gap-2">
        <h4 className="fs-17px fw-500 m-0">{planData?.name || '___'}</h4>
        <span className="px-2 py-1 rounded fs-12px" style={{ backgroundColor: '#D2F2FF' }}>
          {planData?.isEnabled ? 'Live' : 'Inactive'}
        </span>
      </div>
      <div className="mt-4">
        <label htmlFor="" className="fs-13px fw-400 text-secondary mb-2">
          Plan Id
        </label>
        <div className="d-flex align-items-center gap-4 flex-wrap">
          <h4 className="fs-13px fw-normal m-0">{planData?.planId || '___'}</h4>
          <a
            href="#/"
            className="color-blue-active fs-13px m-0 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            View Subscribers
          </a>
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="" className="fs-13px fw-400 text-secondary mb-2">
          Products
        </label>
        <div className="d-flex flex-wrap gap-3">
          {selectedProductIds.length > 0 &&
          PRODUCTS.some((product) => selectedProductIds.includes(product.id)) ? (
            PRODUCTS.map(
              (product) =>
                selectedProductIds.includes(product.id) && (
                  <span
                    key={product.id}
                    className="rounded p-2 d-inline-block fs-13px"
                    style={{ backgroundColor: '#E9F1FE' }}
                  >
                    {product.name}
                  </span>
                )
            )
          ) : (
            <span className="text-muted fs-13px">___ </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ColumnOne;
