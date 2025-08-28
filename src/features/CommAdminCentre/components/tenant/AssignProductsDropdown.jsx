import React from 'react';
import { AVAILABLE_PRODUCTS } from './data';

function AssignProductsDropdown({
  formik,
  selectedProducts,
  onProductSelect,
  onProductRemove,
  className,
}) {
  const handleProductToggle = (product) => {
    const isSelected = selectedProducts.some((p) => p.id === product.id);
    if (isSelected) {
      onProductRemove(product.id);
    } else {
      onProductSelect(product);
    }
  };

  return (
    <div className="dropdown">
      <img
        src="/call-flows-hours/CaretDown.svg"
        className="position-absolute"
        alt=""
        style={{ right: '9px', top: '50%', transform: 'translateY(-50%)' }}
      />
      <div
        id="dropdownMenuButton1"
        data-bs-toggle="dropdown"
        data-bs-auto-close="outside"
        aria-expanded="false"
        className={`form-control bg-white d-flex flex-wrap gap-2 ps-2 ${className}`}
        style={{ minHeight: '38px' }}
      >
        {selectedProducts.map((product) => (
          <div
            key={product.id}
            className="assign-product-item px-2 py-1 fs-12px rounded-2 d-flex align-items-center gap-2"
            style={{ backgroundColor: '#CCE8FD' }}
          >
            <span className="text-capitalize">{product.name}</span>
            <img
              src="/tenant/close.svg"
              alt=""
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onProductRemove(product.id);
              }}
            />
          </div>
        ))}
        {selectedProducts.length === 0 && (
          <span className="text-muted px-2 py-1 fs-12px">Select products</span>
        )}
      </div>

      <ul
        className="dropdown-menu w-100 p-2 add-user-dropdown"
        aria-labelledby="dropdownMenuButton1"
      >
        {AVAILABLE_PRODUCTS.map((product) => (
          <li
            key={product.id}
            className="dropdown-item px-3 py-2 d-flex align-items-center gap-1"
            onClick={() => handleProductToggle(product)}
            style={{ cursor: 'pointer' }}
          >
            <div className="check-box">
              <input
                type="checkbox"
                id={`product-${product.id}`}
                checked={selectedProducts.some((p) => p.id === product.id)}
                onChange={(e) => {
                  e.stopPropagation();
                  handleProductToggle(product);
                }}
              />
              <label htmlFor={`product-${product.id}`} onClick={(e) => e.stopPropagation()}>
                <span>{product.name}</span>
              </label>
            </div>
          </li>
        ))}
      </ul>

      {formik?.touched.products && formik?.errors.products && (
        <div className="invalid-feedback">{formik?.errors.products}</div>
      )}
    </div>
  );
}

export default AssignProductsDropdown;
