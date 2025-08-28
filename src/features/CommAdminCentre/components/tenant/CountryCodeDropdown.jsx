import React from 'react';

function CountryCodeDropdown({
  widthvalue,
  options = [],
  selected,
  onSelect,
  isInvalid,
  className = '',
  formik,
}) {
  // Default flag
  const defaultFlag = '/tenant/us-flag.svg';

  // Find the selected country object based on ID
  const findSelectedCountry = () => {
    // If options aren't valid, return null
    if (!Array.isArray(options) || options.length === 0) {
      return null;
    }

    // If selected is empty string, return null (don't auto-select)
    if (selected === '') {
      return null;
    }

    // Otherwise find the country with matching ID
    const country = options.find((item) => item?.id === selected);
    return country || null;
  };

  const selectedCountry = findSelectedCountry();

  return (
    <div>
      <div className={`dropdown ${className}`}>
        <div
          className="form-control bg-white position-relative "
          data-bs-toggle="dropdown"
          aria-expanded="false"
          style={{
            height: '38px',
            border: isInvalid ? '1px solid red' : '',
          }}
        >
          <div className="d-flex align-items-center gap-1" style={{ height: '100%' }}>
            <div>
              {selectedCountry && selectedCountry.attributes ? (
                <img
                  src={`/tenant/${selectedCountry.attributes.iso_code?.toLowerCase()}-flag.svg`}
                  alt={selectedCountry.attributes.name || ''}
                  onError={(e) => {
                    e.target.src = defaultFlag;
                  }}
                />
              ) : (
                <img src={defaultFlag} alt="Default flag" />
              )}
            </div>
            <div>{selectedCountry ? `+${selectedCountry.id}` : ''}</div>
          </div>
          <img
            className="position-absolute"
            src="/assets/call-flows-hours/CaretDown.svg"
            alt=""
            style={{ right: '8px', top: '50%', transform: 'translateY(-50%)' }}
          />
        </div>
        <ul
          className="dropdown-menu p-2"
          style={{ width: widthvalue, height: '200px', overflowY: 'scroll' }}
        >
          {Array.isArray(options) &&
            options.map((country) => {
              // Skip invalid country objects
              if (!country || !country.id || !country.attributes) return null;

              return (
                <li
                  key={country.id}
                  className={`dropdown-item px-3 py-2 cursor-pointer rounded ${
                    selected === country.id ? 'bg-titan-water color-blue-active' : ''
                  }`}
                  onClick={() => onSelect(country.id)}
                >
                  <div className="d-flex align-items-center gap-1" style={{ height: '100%' }}>
                    <div>
                      <img
                        src={`/tenant/${country.attributes.iso_code?.toLowerCase()}-flag.svg`}
                        alt={country.attributes.name || ''}
                        onError={(e) => {
                          e.target.src = defaultFlag;
                        }}
                      />
                    </div>
                    <div>{`+${country.id} (${country.attributes.name || 'Unknown'})`}</div>
                  </div>
                </li>
              );
            })}
        </ul>
      </div>
      {formik && formik.touched && formik.touched.phone && formik.errors && formik.errors.phone && (
        <div className="invalid-feedback" style={{ color: 'transparent' }}>
          required
        </div>
      )}
    </div>
  );
}

export default CountryCodeDropdown;
