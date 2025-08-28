import React, { useEffect, useRef, useState } from 'react';
import countryCodes from 'country-codes-list';
import getUnicodeFlagIcon from 'country-flag-icons/unicode';

function PhoneNumber({
  label,
  id,
  placeholder,
  type,
  name,
  onChange,
  value,
  style,
  formik,
  errorShow,
}) {
  const [activeCountry, setActiveCountry] = useState();
  const [searchValue, setSearchValue] = useState('');
  const [searchFocus, setSearchFocus] = useState();
  const searchRef = useRef(null);
  const countryCodeListData = countryCodes.customList(
    'countryCode',
    '{countryNameEn} (+{countryCallingCode})'
  );
  const countryCodeList = [];

  Object.keys(countryCodeListData).forEach((key) => {
    countryCodeList.push({ country: key, code: countryCodeListData[key] });
  });

  useEffect(() => {
    searchRef.current.addEventListener('input', () => {
      setSearchValue(searchRef.current.value);
    });
    searchRef.current.addEventListener('focus', () => {
      setSearchFocus(true);
    });
    searchRef.current.addEventListener('blur', () => {
      setSearchFocus(false);
    });
  }, [searchRef]);

  const handleNumberInput = (e) => {
    const maxNum = 10;

    let inputVal = e.target.value;

    if (!Number.isInteger(Number(inputVal))) {
      inputVal = inputVal.replace(/\D/g, '');
    }

    if (inputVal.length > maxNum) {
      inputVal = inputVal.slice(0, maxNum);
    }

    e.target.value = inputVal;
  };

  useEffect(() => {
    if (value?.countryCode) {
      if (value?.countryCode) {
        countryCodeList?.map((country) => {
          if (country?.code?.toLowerCase().includes(`+${value?.countryCode}`?.toLowerCase())) {
            setActiveCountry([country.country, `+${value?.countryCode}`]);
          }
          return null;
        });
      }
    }
  }, [value, searchValue]);

  useEffect(() => {
    if (activeCountry && activeCountry[1]) {
      formik.setFieldValue('countryCode', activeCountry[1]);
    }
  }, [activeCountry]);

  return (
    <div className="form-group mt-3">
      <label className="text-primary mb-2" htmlFor={id}>
        {label}
      </label>
      <div className="d-flex gap-10px">
        <div className="dropdown">
          <input
            className="w-100 max-w-120px form-control bg-white cursor-pointer dropdown-toggle"
            href="#"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            readOnly
            value={`${
              activeCountry && activeCountry[0] ? getUnicodeFlagIcon(activeCountry[0]) : ''
            } ${activeCountry && activeCountry[1] ? activeCountry[1] : ''}`}
          />

          <ul className="dropdown-menu shadow py-20px">
            <div className="input-group mb-3 px-20px">
              <span
                className={`input-group-text bg-white ${
                  searchFocus ? ' border border-blue-jordy' : ''
                }`}
                id="basic-addon1"
              >
                <img src="/svg/icons/search.svg" alt="" />
              </span>
              <input
                ref={searchRef}
                type="tel"
                className="form-control bg-white border-start-0"
                placeholder="Search country"
                aria-label="Search country"
                aria-describedby="basic-addon1"
              />
            </div>
            <div className="scrollbox px-20px">
              <div className="overflow-auto scrollbox-content max-h-300px">
                {countryCodeList.map((item, index) => {
                  if (
                    item?.country?.toLowerCase().includes(searchValue?.toLowerCase()) ||
                    item?.code?.toLowerCase().includes(searchValue?.toLowerCase())
                  ) {
                    return (
                      <li key={index}>
                        <button
                          type="button"
                          className="dropdown-item py-12px px-21px
                       d-flex align-items-center gap-2"
                          href="#"
                          onMouseDown={() => {
                            setActiveCountry([item.country, /\(([^)]+)\)/.exec(item.code)[1]]);
                          }}
                        >
                          <span className="fs-5">{getUnicodeFlagIcon(item.country)} </span>
                          <span>{item.code}</span>
                        </button>
                      </li>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          </ul>
        </div>
        <div className="d-flex flex-column w-100">
          <input
            type={type}
            className="form-control bg-white"
            id={id}
            placeholder={placeholder}
            // defaultValue=""
            onInput={(e) => handleNumberInput(e)}
            name={name}
            onChange={onChange}
            value={value?.number ? value?.number : ''}
            style={style}
          />
          {errorShow}
        </div>
      </div>
    </div>
  );
}

export default PhoneNumber;
