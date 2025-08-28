import React from 'react';

function FilterHeader({ isFilterApplied, handleUpdateFilter, handleCloseFilter }) {
  return (
    <div className="d-flex align-items-center justify-content-between px-4 py-3 filter__edit__header">
      <div className="d-flex align-items-center gap-3">
        <h4 className="fs-14px fw-500 m-0 filter__name__change">
          {isFilterApplied.isEditing ? 'Edit Filters' : 'View Filters'}
        </h4>
        {!isFilterApplied.isEditing && (
          <span
            className="fs-12px color-blue-active cursor-pointer filter__edit_button"
            onClick={() => {
              handleUpdateFilter('edit');
            }}
          >
            <i className="bi bi-pencil me-1" />
            Edit
          </span>
        )}
      </div>
      <div className="d-flex gap-3 align-items-center mt-2">
        <img
          className="cursor-pointer analytic__close"
          id="closeFilter"
          src="/analytics__images/close__icon.svg"
          alt=""
          onClick={handleCloseFilter}
        />
      </div>
    </div>
  );
}

export default FilterHeader;
