import React, { useState, useEffect } from 'react';
import Checkbox from '../../Common/Checkbox';

function ConfigureList({
  columnId,
  columnName,
  checked,
  handleColumnStatusUpdate,
  handleColumnNameUpdate,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(columnName);
  const [isValid, setIsValid] = useState(true);

  // Sync inputValue with columnName prop
  useEffect(() => {
    setInputValue(columnName);
  }, [columnName]);

  // Handle edit button click
  const handleEditClick = () => {
    setIsEditing(true);
    setIsValid(true);
  };

  // Handle done button click
  const handleDoneClick = () => {
    if (inputValue.trim() === '') {
      setIsValid(false);
      return;
    }
    setIsEditing(false);
    handleColumnNameUpdate(columnId, inputValue);
  };

  // Handle input change
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setIsValid(e.target.value.trim() !== '');
  };

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (inputValue.trim() !== '') {
        handleDoneClick();
      } else {
        setIsValid(false);
      }
    }
  };

  return (
    <div className="configure-list-outer">
      <div
        className={`d-flex align-items-center justify-content-between p-10px rounded configure-list bg-titan-water-hover mb-2 ${
          isEditing ? 'd-none' : ''
        }`}
      >
        <div className="d-flex align-items-center gap-3">
          <div>
            <Checkbox
              title=""
              id={columnId}
              checked={checked}
              onChange={(e) => handleColumnStatusUpdate(columnId, e.target.checked)}
            />
          </div>
          <div>
            <p className="fs-13px m-0">{columnName}</p>
          </div>
        </div>
        <div>
          <button
            type="button"
            className="p-0 border-0 bg-transparent edit-btn"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            title="Edit"
            onClick={handleEditClick}
          >
            <img src="/gsoft-admin-invoice-and-payment/pencil-2.svg" alt="Edit" />
          </button>
        </div>
      </div>
      {isEditing && (
        <div className="position-relative mb-2">
          <div className="position-relative">
            <input
              type="text"
              className={`form-control bg-white ${!isValid ? 'border-danger' : ''}`}
              style={{ height: '42.01px', border: `1px solid  ${!isValid ? 'red' : '#C3CEE9'}` }}
              value={inputValue}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
            />
            <button
              type="button"
              className="button__black py-2 position-absolute"
              onClick={handleDoneClick}
              disabled={!isValid || inputValue.trim() === ''}
              style={{
                height: '28px',
                top: '50%',
                transform: 'translateY(-50%)',
                right: '5px',
                minHeight: 'auto',
                opacity: !isValid || inputValue.trim() === '' ? '0.6' : '1',
                cursor: !isValid || inputValue.trim() === '' ? 'not-allowed' : 'pointer',
              }}
            >
              Done
            </button>
          </div>
          {!isValid && <div className="text-danger fs-12px mt-1">{columnName} cannot be empty</div>}
        </div>
      )}
    </div>
  );
}

export default ConfigureList;
