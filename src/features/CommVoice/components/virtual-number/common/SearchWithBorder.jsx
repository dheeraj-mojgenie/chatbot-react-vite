import React from 'react';

function SearchWithBorder({ placeholderText, searchTerm, onChange, clearBtn }) {
  return (
    <div
      className="input-group search-input-group custom-search-sidebar-border rounded overflow-hidden"
      style={{ height: '38px', border: '1px solid #afb5bf', outline: 'none' }}
    >
      <span className="input-group-text border-0 bg-white" id="basic-addon1">
        <img src="/assets/search-form.svg" alt="" />
      </span>
      <input
        type="text"
        className="form-control border-0 px-0 bg-white search-input pe-5 custom_search fs-12px fs-sm-13px py-0"
        style={{ height: '35px' }}
        placeholder={placeholderText}
        aria-label="search"
        aria-describedby="basic-addon1"
        value={searchTerm}
        onChange={onChange}
      />
      {searchTerm && (
        <img
          src="/bot-admin/search-close.svg"
          alt=""
          className="search-close search-clear"
          onClick={clearBtn}
        />
      )}
    </div>
  );
}

export default SearchWithBorder;
