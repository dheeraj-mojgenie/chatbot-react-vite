import React, { useState, useRef } from 'react';
import CheckboxTickChat from '../../../../common/components/forms/CheckboxTIckChat';

function VirtualNumberList({
  setIsModalOpen = () => {},
  virtualNumberId = '',
  rolesIcon = '',
  telNumber = '',
  countryName = '',
  virtualType = '',
  voiceType = '',
  callFlowId = null,
  callFlowList = [],
}) {
  const [isDisabled, setIsDisabled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedFlowId, setSelectedFlowId] = useState(callFlowId);
  const dropdownRef = useRef(null);

  const dropdownStyle = {
    top: 'calc(100% - -1px)',
    zIndex: '999',
    width: '100%',
    left: '0',
  };

  // Function to get the flow name by ID
  const getFlowNameById = (flowId) => {
    const flow = callFlowList?.find((item) => item?.id === flowId);
    return flow?.attributes?.name || 'Select Flow';
  };

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleSelect = (flowId, e) => {
    e.stopPropagation();
    setSelectedFlowId(flowId);
    setIsDropdownOpen(false);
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
        <div>
          <button
            type="button"
            className="btn bg-tropical-blue text-blueberry voice-btn btn-voice fs-10px fw-bolder"
          >
            {voiceType}
          </button>
        </div>
      </td>

      <td>
        <div
          ref={dropdownRef}
          className={`d-inline-flex align-items-center gap-3 cursor-pointer table-dropdown position-relative p-2 rounded ${
            isDropdownOpen ? 'border border-primary' : ''
          }`}
          onClick={toggleDropdown}
        >
          <img className="pe-none" src="/assets/TreeStructureblue.svg" alt="" />
          <span className="d-inline-block pe-none text-truncate" style={{ width: '110px' }}>
            {getFlowNameById(selectedFlowId)}
          </span>
          <img className="pe-none" src="/call-flows-hours/CaretDown.svg" alt="" />
          <ul
            className={`bg-white rounded-2 shadow p-2 px-3 position-absolute table-dropdown-options ${
              isDropdownOpen ? '' : 'd-none'
            }`}
            style={dropdownStyle}
          >
            {callFlowList?.map((flowItem, idx) => (
              <li
                key={idx}
                onClick={(e) => handleSelect(flowItem?.id, e)}
                className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                  selectedFlowId === flowItem?.id ? 'bg-titan-water color-blue-active' : ''
                }`}
                style={{ padding: '10px', marginBottom: '2px' }}
              >
                {flowItem?.attributes?.name}
              </li>
            ))}
          </ul>
        </div>
      </td>

      <td>
        <div className="d-flex gap-4 align-items-center justify-content-end">
          <p className="mb-0 d-flex gap-1" />
          <CheckboxTickChat
            checkid="activeId"
            active={isDisabled}
            onChange={() => {}}
            onClick={(e) => {
              e.preventDefault();
              setIsDisabled(!isDisabled);
            }}
          />
          <a
            href="#/"
            className=""
            onClick={(e) => {
              e.preventDefault();
              setIsModalOpen({
                isVisible: true,
                id: virtualNumberId,
                type: 'delete-vertical-number',
                title: telNumber,
              });
            }}
          >
            <img className="ms-2" src="/assets/trash.svg" alt="" />
          </a>
        </div>
      </td>
    </tr>
  );
}

export default VirtualNumberList;
