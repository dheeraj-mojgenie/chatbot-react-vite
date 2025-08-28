import React from 'react';
import { Link } from 'react-router-dom';
import CheckboxButton from './CheckboxButton';
import Selectbox from './Selectbox';
import ProductSelection from './ProductSelection';

const PRODUCTS = [
  { id: 1, name: 'Comm voice', value: 'comm-voice', disable: false },
  { id: 2, name: 'Comm chat', value: 'comm-chat', disable: true },
  { id: 3, name: 'Comm desk', value: 'comm-desk', disable: true },
  { id: 4, name: 'Comm campaign', value: 'comm-campaign', disable: true },
];

function AddUserForm({ formik, userTypes, tenantList, pageType, isLoading }) {
  function convertSelectboxFormat(rolesData) {
    let rolesArray = rolesData;
    if (!Array.isArray(rolesData)) {
      if (rolesData && rolesData.data && Array.isArray(rolesData.data)) {
        rolesArray = rolesData.data;
      } else if (typeof rolesData === 'object' && rolesData !== null) {
        rolesArray = Array.isArray(Object.values(rolesData))
          ? Object.values(rolesData)
          : [rolesData];
      } else {
        return [];
      }
    }
    const convertedArray = rolesArray
      .map((role) => {
        if (!role) return null;
        try {
          const id = role.id ? parseInt(role.id, 10) : null;
          const name = role.attributes && role.attributes.name ? role.attributes.name : 'Unknown';
          const value = name.toLowerCase().replace(/\s+/g, '_');
          return {
            id,
            attributes: {
              name,
            },
            value,
          };
        } catch (error) {
          return null;
        }
      })
      .filter(Boolean);
    return convertedArray;
  }

  const handleProductSelectionChange = (updatedProductIds = []) => {
    formik.setFieldValue('products', updatedProductIds);
  };

  return (
    <div className="">
      <div className="row">
        <div className="col-md-6 mb-3">
          <div>
            <label htmlFor="" className="fs-13px fw-normal mb-2">
              First Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={`form-control bg-white ${
                formik.touched.firstName && formik.errors.firstName ? 'is-invalid' : ''
              }`}
              placeholder="Enter first name"
              name="firstName"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.firstName}
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <div className="invalid-feedback">{formik.errors.firstName}</div>
            )}
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div>
            <label htmlFor="" className="fs-13px fw-normal mb-2">
              Last Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={`form-control bg-white ${
                formik.touched.lastName && formik.errors.lastName ? 'is-invalid' : ''
              }`}
              placeholder="Enter last name"
              name="lastName"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.lastName}
            />
            {formik.touched.lastName && formik.errors.lastName && (
              <div className="invalid-feedback">{formik.errors.lastName}</div>
            )}
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div>
            <label htmlFor="" className="fs-13px fw-normal mb-2">
              Email <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={`form-control bg-white ${
                formik.touched.email && formik.errors.email ? 'is-invalid' : ''
              }`}
              placeholder="example@organization.com"
              name="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="invalid-feedback">{formik.errors.email}</div>
            )}
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div>
            <label htmlFor="" className="fs-13px fw-normal mb-2">
              Phone Number <span className="text-danger">*</span>
            </label>
            <div className="d-flex align-items-center gap-2">
              <div style={{ flexBasis: '100%' }}>
                <input
                  type="text"
                  className={`form-control bg-white ${
                    formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''
                  }`}
                  placeholder="+911234567890"
                  name="phone"
                  onChange={(e) => {
                    let { value } = e.target;
                    value = value.replace(/[^+\d]/g, '');
                    if (value.length <= 13) {
                      formik.setFieldValue('phone', value);
                    }
                  }}
                  onFocus={(e) => {
                    if (!formik.values.phone) {
                      formik.setFieldValue('phone', '+91');
                      setTimeout(() => {
                        e.target.setSelectionRange(3, 3);
                      }, 0);
                    }
                  }}
                  onBlur={formik.handleBlur}
                  value={formik.values.phone || ''}
                />
                {formik.touched.phone && formik.errors.phone && (
                  <div className="invalid-feedback">{formik.errors.phone}</div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div>
            <label htmlFor="" className="fs-SelectBoxNew13px fw-normal mb-2">
              Tenant <span className="text-danger">*</span>
            </label>
            <div>
              <Selectbox
                options={convertSelectboxFormat(tenantList)}
                selected={formik.values.tenant}
                placeholder="Select tenant"
                isError={formik.touched.tenant && formik.errors.tenant}
                onSelect={(value) => {
                  formik.setFieldValue('tenant', value);
                }}
                disabled={pageType === 'Edit'}
                name="tenant"
              />
              {formik.errors.tenant !== '' && (
                <div className="invalid-feedback">{formik.errors.tenant}</div>
              )}
              <div className="invalid-feedback">{formik.errors.tenant}</div>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div>
            <label htmlFor="" className="fs-13px fw-normal mb-2">
              User Type <span className="text-danger">*</span>
            </label>
            <div>
              <Selectbox
                options={convertSelectboxFormat(userTypes)}
                selected={formik.values.role}
                placeholder="Select user type"
                isError={formik.touched.role && formik.errors.role}
                onSelect={(value) => {
                  formik.setFieldValue('role', value);
                }}
              />
            </div>
          </div>
        </div>
        <div className="col-md-12 mb-3">
          <div>
            <label htmlFor="" className="fs-13px fw-normal mb-2">
              Assign Products <span className="text-danger">*</span>
            </label>
            <div>
              <ProductSelection
                options={PRODUCTS}
                selectedProductIds={formik?.values?.products || []}
                onProductSelectionChange={handleProductSelectionChange}
                isError={formik.touched.products && formik.errors.products}
              />
              {formik.touched.products && formik.errors.products && (
                <div className="invalid-feedback">{formik.errors.products}</div>
              )}
            </div>
          </div>
        </div>
        <div className="col-md-12 mb-4">
          <div className="d-flex gap-1 align-items-top">
            <div>
              <CheckboxButton
                title=""
                id="terms"
                onChange={(e) => {
                  formik.setFieldValue('terms', e.target.checked);
                }}
                checked={formik.values.terms}
                isInvalid={formik.touched.terms && formik.errors.terms}
              />
            </div>
            <div>
              <p className="fs-13px fw-normal m-0">
                I agree to the Gsoft comm{' '}
                <a href="#/" className="color-blue-active">
                  user agreement
                </a>{' '}
                and{' '}
                <a href="#/" className="color-blue-active">
                  privacy policy
                </a>
                . <span className="text-danger">*</span>
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-12">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className="button__black"
              onClick={(e) => {
                e.preventDefault();
                formik.handleSubmit();
              }}
              disabled={isLoading}
            >
              {isLoading ? ' Adding...' : ' Add User'}
            </button>
            <Link to="/comm-admin-centre/tenant#users" type="button" className="button__white">
              Cancel
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddUserForm;
