/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable indent */
/* eslint-disable react/no-unknown-property */
import React, { useEffect, useRef, useState } from 'react';
import CountryCodes from 'country-codes-list';
import getUnicodeFlagIcon from 'country-flag-icons/unicode';

function MobileWithCountry({ type, id, placeholder }) {
  const [activeCountry, setActiveCountry] = useState(['IN', '+91']);
  const [searchValue, setSearchValue] = useState('');
  const [searchFocus, setSearchFocus] = useState();
  const searchRef = useRef(null);
  const countryCodeListData = CountryCodes.customList(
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
  return (
    <div className="form-group">
      <div className="">
        <div className="dropdown">
          <div className="input-group">
            <span
              className="input-group-text  bg-white cursor-pointer dropdown-toggle"
              data-bs-toggle="dropdown"
              text={`${getUnicodeFlagIcon(activeCountry[0])} ${activeCountry[1]}`}
              id="basic-addon1"
            >
              <img src="/assets/flag.svg" alt="" /> +1
            </span>
            <ul
              className="dropdown-menu shadow-6 py-20px dropdown-country-list"
              style={{ width: '250px' }}
            >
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
                    if (item.country.toLowerCase().includes(searchValue.toLowerCase()) ||
                        item.code.toLowerCase().includes(searchValue.toLowerCase())) {
                      return (
                        <li key={index}>
                          <a
                            className="dropdown-item py-12px px-21px d-flex align-items-center gap-2"
                            href="#"
                            onClick={() => {
                              setActiveCountry([item.country, /\(([^)]+)\)/.exec(item.code)[1]]);
                            }}
                          >
                            <span className="fs-5">{getUnicodeFlagIcon(item.country)} </span>
                            <span>{item.code}</span>
                          </a>
                        </li>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            </ul>
            <input
              type={type}
              className="form-control bg-white"
              id={id}
              placeholder={placeholder}
              defaultValue=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobileWithCountry;
