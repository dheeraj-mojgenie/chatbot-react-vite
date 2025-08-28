import React from 'react';

function SearchWithBorder({ placeholderText }) {
  return (
    <div className="input-group search-input-group border-end-0 custom-search-sidebar rounded">
      <span className="input-group-text search-input-text  bg-white  " id="basic-addon1">
        <img src="/assets/search-form.svg" alt="" />
      </span>
      <input
        type="search"
        className="form-control border-start-0 px-0 bg-white search-input pe-3"
        placeholder={placeholderText}
        aria-label="search"
        aria-describedby="basic-addon1"
      />
    </div>
  );
}

export default SearchWithBorder;
