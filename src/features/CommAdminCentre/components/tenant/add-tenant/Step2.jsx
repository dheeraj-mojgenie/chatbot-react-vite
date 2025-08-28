import React from 'react';

function Step2({ isEditMode, formik, countries }) {
  return (
    <div>
      <h4 className="fs-14px fw-500 mt-0 mb-4 pt-2">Tenant Details</h4>
      <div className="row">
        <div className="col-lg-6 mb-3">
          <div>
            <label htmlFor="companyName" className="fs-13px mb-2">
              Company Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              placeholder="Enter company name"
              className={`form-control bg-white ${
                formik.submitCount > 0 && formik.errors.companyName ? 'is-invalid' : ''
              }`}
              value={formik.values.companyName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.submitCount > 0 && formik.errors.companyName && (
              <div className="invalid-feedback">{formik.errors.companyName}</div>
            )}
          </div>
        </div>

        <div className="col-lg-6 mb-0">
          <div>
            <label htmlFor="country" className="fs-13px mb-2">
              Country <span className="text-danger">*</span>
            </label>
            <select
              className={`form-select select form-select-custom role bg-transparent text-black  ${
                formik.submitCount > 0 && formik.errors.country ? 'is-invalid' : ''
              }`}
              style={{ marginBottom: 0 }}
              aria-label="Default select example"
              name="country"
              onChange={(e) => {
                formik.setFieldValue('country', e?.target?.value);
              }}
              value={formik.values.country || 'select'}
            >
              <option value="select" disabled>
                -Select region-
              </option>
              {countries?.map((country, index) => (
                <option value={country?.id} key={index}>
                  {country?.attributes?.name}
                </option>
              ))}
            </select>
            {formik.submitCount > 0 && formik.errors.country && (
              <div className="invalid-feedback">{formik.errors.country}</div>
            )}
          </div>
        </div>

        <div className="col-lg-6 mb-3">
          <div>
            <label htmlFor="adminEmail" className="fs-13px mb-2">
              Company Admin Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              id="adminEmail"
              name="adminEmail"
              placeholder="example@organization.com"
              className={`form-control bg-white ${
                formik.submitCount > 0 && formik.errors.adminEmail ? 'is-invalid' : ''
              }`}
              value={formik.values.adminEmail}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              readOnly={isEditMode}
              style={isEditMode ? { opacity: '85%', cursor: 'not-allowed' } : {}}
            />
            {formik.submitCount > 0 && formik.errors.adminEmail && (
              <div className="invalid-feedback">{formik.errors.adminEmail}</div>
            )}
          </div>
        </div>

        <div className="col-lg-6 mb-3">
          <label htmlFor="adminPhone" className="fs-13px mb-2">
            Company Admin Phone Number <span className="text-danger">*</span>
          </label>
          <div className="d-flex gap-3">
            <div className="w-100">
              <input
                type="text"
                className={`form-control bg-white ${
                  formik.touched.adminPhone?.number && formik.errors.adminPhone?.number
                    ? 'is-invalid'
                    : ''
                }`}
                placeholder="+911234567890"
                name="adminPhone.number"
                onChange={(e) => {
                  let { value } = e.target;
                  value = value.replace(/[^+\d]/g, '');
                  if (value.length <= 13) {
                    formik.setFieldValue('adminPhone.number', value);
                  }
                }}
                onFocus={(e) => {
                  if (!formik.values.adminPhone?.number) {
                    formik.setFieldValue('adminPhone.number', '+91');
                    setTimeout(() => {
                      e.target.setSelectionRange(3, 3);
                    }, 0);
                  }
                }}
                onBlur={formik.handleBlur}
                value={formik.values.adminPhone?.number || ''}
                readOnly={isEditMode}
                style={isEditMode ? { opacity: '85%', cursor: 'not-allowed' } : {}}
              />
              {formik.touched.adminPhone?.number && formik.errors.adminPhone?.number && (
                <div className="invalid-feedback">{formik.errors.adminPhone?.number}</div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-12 mb-3">
          <div>
            <label htmlFor="address" className="fs-13px mb-2">
              Company Address <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="address"
              name="address"
              placeholder="Nexonnext Corporation, Unit 23, street 47, New Jersy, United States"
              className={`form-control bg-white ${
                formik.submitCount > 0 && formik.errors.address ? 'is-invalid' : ''
              }`}
              value={formik.values.address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.submitCount > 0 && formik.errors.address && (
              <div className="invalid-feedback">{formik.errors.address}</div>
            )}
          </div>
        </div>

        <div className="col-lg-6 mb-3">
          <div>
            <label htmlFor="website" className="fs-13px mb-2">
              Company Website <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="website"
              name="website"
              placeholder="http://www.Nexonnextcorp.com"
              className={`form-control bg-white ${
                formik.submitCount > 0 && formik.errors.website ? 'is-invalid' : ''
              }`}
              value={formik.values.website}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.submitCount > 0 && formik.errors.website && (
              <div className="invalid-feedback">{formik.errors.website}</div>
            )}
          </div>
        </div>

        <div className="col-lg-6 mb-3">
          <div>
            <label htmlFor="zipCode" className="fs-13px mb-2">
              Zip Code <span className="text-danger">*</span>
            </label>
            <input
              type="number"
              id="zipCode"
              name="zipCode"
              placeholder="123456"
              className={`form-control bg-white ${
                formik.submitCount > 0 && formik.errors.zipCode ? 'is-invalid' : ''
              }`}
              value={formik.values.zipCode}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.submitCount > 0 && formik.errors.zipCode && (
              <div className="invalid-feedback">{formik.errors.zipCode}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Step2;
