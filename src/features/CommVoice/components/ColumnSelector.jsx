import React, { useState, useEffect } from 'react';

function ColumnSelector({ show, onClose, updateColumn = [], setUpdateColumn = () => {} }) {
  const [columns, setColumns] = useState(updateColumn);
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    const allChecked = columns?.every((column) => column.checked || column.disabled);
    setSelectAll(allChecked);
  }, [columns]);

  function handleColumnChange(id) {
    const updatedColumns = columns?.map((column) => {
      if (column.id === id) {
        return { ...column, checked: !column.checked };
      }
      return column;
    });
    setColumns(updatedColumns);
  }

  function handleSelectAllChange() {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    const updatedColumns = columns?.map((column) => {
      if (!column.disabled) {
        return { ...column, checked: newSelectAll };
      }
      return column;
    });
    setColumns(updatedColumns);
  }
  function handleClose() {
    onClose();
  }

  function handleUpdateColumns(e) {
    e.preventDefault();
    const checkedColumns = columns?.filter((column) => column.checked);
    setUpdateColumn(checkedColumns);
    handleClose();
  }

  return (
    <>
      <div
        className={`offcanvas offcanvas-end map-topic-canvas ${show ? 'showing' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasMapBot"
        aria-labelledby="offcanvasRightLabel"
      >
        <div className="offcanvas-header offcanvas-header-title d-flex align-items-center px-25px mt-2 border-0">
          <div className="d-flex flex-column">
            <h5 className="offcanvas-title fs-16px fw-medium" id="offcanvasRightLabel">
              Column Selector
            </h5>
          </div>
          <div className="ms-auto">
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
              onClick={handleClose}
            />
          </div>
        </div>
        <div className="offcanvas-body p-4 px-25px pt-0">
          <div className="d-flex justify-content-between mt-3">
            <p className="fs-13px text-primary mb-0">
              <span className="fw-medium">
                {columns.filter((column) => !column.checked).length}
              </span>{' '}
              Columns Unselected
            </p>
            <a href="#/" className="fs-13px text-blue-active mb-0 fw-medium select-all-checkbox">
              <div className="check-box">
                <input
                  type="checkbox"
                  id="selectAll"
                  checked={selectAll}
                  onChange={handleSelectAllChange}
                />
                <label className="text-primary mb-0" htmlFor="selectAll">
                  Select All
                </label>
              </div>
            </a>
          </div>
          <div className="select-all-checkbox-list mt-3">
            {columns.map((column) => (
              <div
                key={column.id}
                role="button"
                className={`colum-selecter d-flex align-items-center mt-2 gap-3 rounded p-3  ${
                  column.disabled ? 'bg-input-gray' : ''
                }`}
              >
                <div className="check-box checkbox-disable">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value=""
                    id={column.id}
                    checked={column.checked}
                    disabled={column.disabled}
                    onChange={() => handleColumnChange(column.id)}
                  />
                  <label className="form-check-label text-primary mb-0" htmlFor={column.id}>
                    {column.name}
                  </label>
                </div>
              </div>
            ))}
            <div className="setting-buttons d-flex align-items-end mt-4 mb-4 pt-3">
              <button
                id="saveColumn"
                data-bs-dismiss="offcanvas"
                type="button"
                className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                onClick={handleUpdateColumns}
              >
                Preview
              </button>
              <button
                type="button"
                data-bs-dismiss="offcanvas"
                className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                onClick={handleClose}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default ColumnSelector;
