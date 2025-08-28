import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function AgentUserListing({
  image,
  name,
  ext,
  email,
  mob,
  onActionSelect,
  id,
  isAllSelected,
  onSelect,
  isActive,
  activateOrDeactivateAgent,
  organisationAdmin,
  // selectedDepartments,
  onDepartmentUpdate,
  departments,
}) {
  const [isSelected, setIsSelected] = useState(false);
  const [tempSelectedDepartments, setTempSelectedDepartments] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    setIsSelected(isAllSelected);
  }, [isAllSelected]);

  const handleDropdownShow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleDropdownClick = (e) => {
    e.stopPropagation();
  };

  const handleDepartmentChange = (departmentId) => {
    setTempSelectedDepartments(() => {
      if (!tempSelectedDepartments.includes(departmentId)) {
        return [...tempSelectedDepartments, departmentId];
      }
      return tempSelectedDepartments.filter((prevId) => prevId !== departmentId);
    });
  };

  const handleConfirm = () => {
    if (onDepartmentUpdate) {
      onDepartmentUpdate(tempSelectedDepartments, id);
      setTempSelectedDepartments([]);
    }
    setIsDropdownOpen(false);
  };

  const handleCancel = () => {
    setIsDropdownOpen(false);
    setTempSelectedDepartments([]);
  };

  const handleAgentSelect = () => {
    const newSelectedState = !isSelected;
    setIsSelected(newSelectedState);
    if (onSelect) {
      onSelect(id, newSelectedState);
    }
  };

  return (
    <tr className="agent-table-row mt-5 mt-lg-1 bg-white shadow-deep rounded mb-2 d-flex flex-column flex-lg-row justify-content-between align-items-center">
      <td>
        <div className="d-flex flex-row align-items-center gap-3 p-3 py-1">
          <div
            role="button"
            onClick={handleAgentSelect}
            className="user-profile-icon bg-gray-blue d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded-circle fw-semibold"
          >
            {isSelected ? (
              <img src="/assets/selected-img.svg" alt="Selected" />
            ) : (
              <img src={image} width={34} height={34} alt="Agent" />
            )}
          </div>
          <div className="d-flex flex-column justify-content-start">
            <Link to={`/comm-telephony/agent-profile/${id}`} className="text-primary fw-medium">
              {name}
            </Link>
            <div className="text-secondary">{ext}</div>
          </div>
        </div>
      </td>
      <td>
        <div className="d-flex flex-column p-3 py-1">
          <div>
            <a
              className="text-blue-active fw-normal"
              href="#/"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              {email}
            </a>
          </div>
          <div>
            <span className="text-secondary">{mob}</span>
          </div>
        </div>
      </td>
      <td />
      <td>
        <div className="dropdown">
          <a href="#/" data-bs-toggle="dropdown" className="drop-case" onClick={handleDropdownShow}>
            <span
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-title="Assign agent to departments"
              className="d-flex align-items-center justify-content-center text-white h-5 w-5 briefcase-hover rounded case-active"
            >
              <img src="/assets/briefcase-img.svg" alt="Departments" />
            </span>
          </a>
          <ul
            className={`dropdown-menu scroll-custom rounded shadow-6 p-4 drop-assign ${
              isDropdownOpen ? 'show' : ''
            }`}
            onClick={handleDropdownClick}
            style={{ minWidth: '250px', maxHeight: '300px', overflowY: 'auto' }}
          >
            <div className="form-group text-start">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <div>
                  <p className="mb-0 text-primary fw-500">Departments</p>
                </div>
                <div className="d-flex">
                  <Link
                    to="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      onActionSelect(-1, 'addDepartment');
                    }}
                  >
                    Add
                  </Link>
                </div>
              </div>
              <div>
                <div className="mt-3">
                  {departments?.map((item) => (
                    <div className="d-flex mb-3 align-items-center" key={`dept-${item.id}`}>
                      <div className="form-check d-flex align-items-center">
                        <input
                          type="checkbox"
                          className="form-check-input me-2"
                          id={`checkbox-dept-${item.id}-agent-${id}`}
                          checked={tempSelectedDepartments.includes(parseInt(item.id, 10))}
                          onChange={() => handleDepartmentChange(parseInt(item.id, 10))}
                        />
                        <label
                          className="form-check-label text-primary mb-0 user-select-none"
                          htmlFor={`checkbox-dept-${item.id}-agent-${id}`}
                          onClick={() => handleDepartmentChange(parseInt(item.id, 10))}
                        >
                          {item?.attributes?.name || item?.name || ''}
                        </label>
                      </div>
                    </div>
                  ))}

                  {departments && departments.length > 0 && (
                    <div className="d-flex mt-4">
                      <div
                        role="button"
                        className="text-center text-uppercase bg-dark rounded close-btn-img d-flex p-2"
                        onClick={handleConfirm}
                        title="Confirm changes"
                      >
                        <img src="/assets/tick-small.svg" alt="Confirm" />
                      </div>
                      <div
                        role="button"
                        className="ms-2 text-center popover-border text-uppercase bg-white rounded close-group tick-btn-img d-flex p-2"
                        onClick={handleCancel}
                        title="Cancel changes"
                      >
                        <img src="/assets/clos-x.svg" alt="Cancel" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </ul>
        </div>
      </td>
      <td className="d-flex gap-5 align-items-center">
        <div className={`d-flex gap-2 align-items-center ${organisationAdmin && 'opacity-50'}`}>
          <label className="switch">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => {
                activateOrDeactivateAgent(e.target.checked ? 'activate' : 'deactivate', id);
              }}
              disabled={organisationAdmin}
            />
            <span className="slider num-check round" />
          </label>
          <p className="mb-0 d-flex">
            Active
            <Link
              data-bs-toggle="tooltip"
              data-bs-title="Once you disable an agent, he will be unable to access the product but still have the license."
              to="#/"
              onClick={(e) => e.preventDefault()}
            >
              <img className="ps-2" src="/assets/Info-dark.svg" alt="Info" />
            </Link>
          </p>
        </div>
        <div className="dropdown">
          <a
            href="#/"
            className=""
            data-bs-toggle="dropdown"
            aria-expanded="false"
            onClick={(e) => e.preventDefault()}
          >
            <img src="/assets/vertical-dot.svg" alt="Menu" />
          </a>
          <ul className="dropdown-menu dropdown-menu-group p-1">
            <li>
              <Link
                to={`/comm-telephony/agent-profile?id=${id}`}
                className="dropdown-item py-3 px-3"
              >
                <img className="me-2" src="/assets/user-pic.svg" alt="" />
                Agent profile
              </Link>
            </li>
            <li>
              <Link to={`/comm-telephony/edit-an-agent/${id}`} className="dropdown-item py-3 px-3">
                <img className="me-2" src="/assets/note-pencil.svg" alt="" />
                Edit agent
              </Link>
            </li>
            {!organisationAdmin && (
              <li>
                <button
                  type="button"
                  className="dropdown-item py-3 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    onActionSelect(id, 'deleteAgent');
                  }}
                >
                  <img className="me-2" src="/assets/Trash.svg" alt="" />
                  Delete agent
                </button>
              </li>
            )}
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default AgentUserListing;
