/* eslint-disable arrow-body-style */
import React, { useState, useEffect, useCallback } from 'react';
import Checkbox from '../../../../common/components/forms/Checkbox';

const PRODUCTS = [
  { id: 1, name: 'Comm voice', value: 'comm-voice', disable: false },
  { id: 2, name: 'Comm chat', value: 'comm-chat', disable: false },
  { id: 3, name: 'Comm desk', value: 'comm-desk', disable: false },
  { id: 4, name: 'Comm campaign', value: 'comm-campaign', disable: false },
];

function ProductSelection({
  options = PRODUCTS,
  isError = false,
  label = '',
  selectedProductIds = [],
  onProductSelectionChange = () => {},
}) {
  const [selectedProducts, setSelectedProducts] = useState(() => {
    return options.reduce((acc, product) => {
      acc[product.value] = selectedProductIds?.includes(product.id);
      return acc;
    }, {});
  });
  useEffect(() => {
    setSelectedProducts(
      options.reduce((acc, product) => {
        acc[product.value] = selectedProductIds?.includes(product.id);
        return acc;
      }, {})
    );
  }, [selectedProductIds, options]);
  const handleProductToggle = useCallback(
    (productValue) => {
      setSelectedProducts((prev) => {
        const newState = {
          ...prev,
          [productValue]: !prev[productValue],
        };
        const selectedIds = options
          .filter((product) => newState[product.value])
          .map((product) => product.id);
        onProductSelectionChange(selectedIds);
        return newState;
      });
    },
    [onProductSelectionChange, options]
  );

  const handleRemoveProduct = useCallback(
    (productValue) => {
      handleProductToggle(productValue);
    },
    [handleProductToggle]
  );

  const selectedProductsData = options.filter((product) => selectedProducts[product.value]);

  return (
    <div>
      {label && <label className="fs-13px fw-regular mb-2">{label}</label>}
      <div className="dropdown">
        <div
          className="form-control cursor-pointer bg-white p-2 pe-5 position-relative"
          data-bs-toggle="dropdown"
          aria-expanded="false"
          style={isError ? { border: '1px solid red', minHeight: '38px' } : { minHeight: '38px' }}
        >
          {selectedProductsData.length > 0 ? (
            <ul className="d-flex gap-2 p-0 flex-wrap">
              {selectedProductsData.map((product) => (
                <li
                  key={product.id}
                  className="d-flex gap-3 align-items-center rounded px-2 py-1"
                  style={{ backgroundColor: '#D0EBFF' }}
                >
                  <p className="fs-13px m-0">{product.name}</p>
                  <img
                    className="cursor-pointer"
                    src="/sub-and-billing/blue__close.svg"
                    alt={`Remove ${product.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveProduct(product.value);
                    }}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <span className="text-muted" style={{ paddingLeft: '5px' }}>
              Select products...
            </span>
          )}
        </div>
        <ul className="dropdown-menu p-0" style={{ width: '100%' }}>
          {options.map((product) => (
            <li
              key={product.id}
              className={`p-3 py-2 ${product.disable ? '' : 'cursor-pointer'}`}
              onClick={(e) => {
                if (!product.disable) {
                  e.stopPropagation();
                  handleProductToggle(product.value);
                }
              }}
            >
              <Checkbox
                title={product.name}
                id={product.value}
                checked={selectedProducts[product.value]}
                onClick={(e) => e.stopPropagation()}
                disabled={product.disable}
              />
            </li>
          ))}
        </ul>
      </div>
      {isError && (
        <p className="text-danger fs-12px mt-1">{isError || 'Please select a valid option'}</p>
      )}
    </div>
  );
}

export default React.memo(ProductSelection);
