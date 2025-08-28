import React, { useState } from 'react';

function BuyedNumberListGrid({
  rolesIcon = '',
  telNumber = '',
  countryName = '',
  virtualType = '',
  voiceType = '',
  monthlyCost = '',
  buyedNumberId = '',
  onSelectionChange = () => {},
}) {
  const [isSelected, setIsSelected] = useState(false);

  const toggleSelection = () => {
    const newSelectedState = !isSelected;
    setIsSelected(newSelectedState);
    onSelectionChange(buyedNumberId, newSelectedState);
  };

  return (
    <tr className="horizontal-table number-grid">
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>
            <img src={rolesIcon} alt="" />
          </div>
          <div>
            <h6 className="fs-13px fw-500 mb-0 text-primary phone-number-virtual">{telNumber}</h6>
          </div>
        </div>
      </td>
      <td>{countryName}</td>
      <td>{virtualType}</td>
      <td>
        <button
          type="button"
          className="btn bg-tropical-blue text-blueberry voice-btn btn-voice fs-10px fw-bolder"
        >
          {voiceType}
        </button>
      </td>
      <td>{monthlyCost}</td>
      <td>
        <div className="virtual-Selection float-end" style={{ width: '150px' }}>
          <button
            type="button"
            className={`btn rounded selectNumber btn-virtual-sel py-2 px-4 ${
              isSelected ? 'bg-blue-active text-white' : 'bg-white text-black'
            }`}
            onClick={toggleSelection}
          >
            {isSelected ? (
              <>
                <img className="pe-2" src="/assets/selected-tick.svg" alt="" />
                Selected
              </>
            ) : (
              'Select number'
            )}
          </button>
        </div>
      </td>
    </tr>
  );
}

export default BuyedNumberListGrid;
