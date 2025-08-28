import React from 'react';

function Department({
  active,
  iconCountColor,
  title,
  subTitle,
  count,
  onActionSelect,
  id,
  onClick,
}) {
  return (
    <div
      className={`hover-effect d-flex align-items-center p-3 gap-13px rounded ${
        active && 'active-company bg-chat-blue'
      }`}
      role={active !== true ? 'button' : undefined}
      onClick={() => onClick(id)}
    >
      <div className="d-flex flex-column">
        <p className="fs-13px fw-semibold mb-0 text-primary group-name">{title}</p>
        <p className="fs-12px  mb-0 text-secondary">{subTitle}</p>
      </div>
      <div className="ms-auto d-flex align-items-center">
        <div
          className={`bg-${iconCountColor} d-flex me-3  align-items-center justify-content-center fs-11px p-2 rounded-pill fw-semibold`}
        >
          <img src="/assets/user-three.svg" className="me-2" alt="" /> {count}
        </div>
        <div className="dropdown">
          <a
            href="#/"
            className=""
            data-bs-toggle="dropdown"
            aria-expanded="false"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <img src="/assets/vertical-dot.svg" alt="" />
          </a>

          <ul className="dropdown-menu dropdown-menu-group  p-3">
            <li>
              <a
                href="#/"
                className="dropdown-item py-3 px-4"
                onClick={(e) => {
                  e.preventDefault();
                  onActionSelect(id, 'editDepartment');
                }}
              >
                <img className="me-2" src="/assets/download-icon.svg" alt="" />
                Edit
              </a>
            </li>
            <li>
              <a
                href="#/"
                className="dropdown-item py-3 px-4"
                onClick={(e) => {
                  e.preventDefault();
                  onActionSelect(id, 'deleteDepartment');
                }}
              >
                <img className="me-2" src="/assets/delete.svg" alt="" />
                Delete
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Department;
