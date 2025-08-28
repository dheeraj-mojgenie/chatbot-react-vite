/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useRef, useState } from 'react';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';

function DualDropdown({
  label,
  selectList,
  selectedoption1,
  selectedoption2,
  options1,
  options2,
  errorBorder,
  onclickSelectList1,
  onclickSelectList2,
  errorMessage,
  onChangeOptions1,
  onChangeOptions2,
  setQuery,
  query,
}) {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const selectboxRef = useRef(null);

  const [filteredDepartments, setFilteredDepartments] = useState([]);
  const [filteredAgents, setFilteredAgents] = useState([]);

  useEffect(() => {
    if (selectList) {
      const filteredItems = options2?.filter((item) =>
        (item.attributes.first_name || '').toLowerCase().includes((query || '').toLowerCase())
      );
      setFilteredAgents(filteredItems);
    } else {
      const filteredItems = options1?.filter((item) =>
        (item.attributes.name || '').toLowerCase().includes((query || '').toLowerCase())
      );
      setFilteredDepartments(filteredItems);
    }
  }, [query, options1, options2, selectList]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef?.current && !selectboxRef?.current.contains(event?.target)) {
        setIsDropDownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef]);

  const handleToggleDropDown = () => {
    setIsDropDownOpen((prevState) => !prevState);
  };

  return (
    <div ref={selectboxRef} className="dropdown position-relative mb-md-0 mb-3">
      <label htmlFor="" className="fs-13px fw-normal mb-2">
        {label}
      </label>
      <a
        className="form-control px-3 align-items-center bg-white w-100 d-flex justify-content-between callbacklist-toggle"
        href="#/"
        role="button"
        onClick={handleToggleDropDown}
        name={selectList ? 'configStartByAgentName' : 'configStartByGroupName'}
        style={errorBorder ? { border: '1px solid red', minHeight: '36px' } : { minHeight: '36px' }}
      >
        <span className="text-primary">{selectList ? selectedoption2 : selectedoption1}</span>
        <img src="/assets/CaretDown.svg" alt="" />
      </a>
      {isDropDownOpen && (
        <ul className="dropdown-menu w-100 p-3 show">
          <div className="group-tab-wrap mb-3">
            <button
              type="button"
              className={`group-button ${selectList ? '' : 'active '}`}
              onClick={onclickSelectList1}
            >
              Group
            </button>
            <button
              type="button"
              className={`group-button ${selectList ? 'active' : ' '}`}
              onClick={onclickSelectList2}
            >
              Agent
            </button>
          </div>
          <div className="p-1">
            <SearchWithBorder
              placeholderText={selectList ? 'Search agent' : 'Search group'}
              onChange={(e) => setQuery(e.target.value)}
              clearBtn={() => setQuery('')}
              searchTerm={query}
            />
          </div>
          <div
            className={`group-item scroll-custom ${selectList ? 'd-none' : ''}`}
            style={{ height: '200px', overflowY: 'scroll' }}
          >
            {filteredDepartments?.map((list) => (
              <li key={list?.id}>
                <a
                  className="dropdown-item d-inline-block px-3 py-2 bg-seaShell-hover"
                  href="#/"
                  name="configStartByGroupName"
                  onClick={() => {
                    onChangeOptions1(list?.id);
                    setIsDropDownOpen(false);
                  }}
                >
                  {list?.attributes?.name}
                </a>
              </li>
            ))}
          </div>
          <div
            className={`agent-item  scroll-custom ${selectList ? '' : 'd-none'}`}
            style={{ height: '200px', overflowY: 'scroll' }}
          >
            {filteredAgents?.map((list) => (
              <li key={list?.id}>
                <a
                  className="dropdown-item d-inline-block px-3 py-2 bg-seaShell-hover"
                  href="#/"
                  name="configStartByAgentName"
                  onClick={() => {
                    onChangeOptions2(list?.id);
                    setIsDropDownOpen(false);
                  }}
                >
                  {list?.attributes?.first_name}
                </a>
              </li>
            ))}
          </div>
        </ul>
      )}
      {errorMessage}
    </div>
  );
}

export default DualDropdown;
