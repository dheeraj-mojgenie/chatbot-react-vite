import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function CustomSelect({ label, id, value }) {
  const [showSelect, setShowSelect] = useState(false);
  const [active, setActive] = useState(value);
  useEffect(() => {}, [showSelect]);
  return (
    <div className="form-group mt-3">
      {label ? (
        <label className={`${value === '' ? 'text-santa-grey' : 'text-primary'} mb-1`} htmlFor={id}>
          {label}
        </label>
      ) : (
        ''
      )}
      <div
        className={`dropdown form-control  form-select border border-1 border-gray h-38px d-flex align-items-center justify-content-start cursor-pointer position-relative ${
          value === '' ? 'bg-cultured-white text-santa-grey' : 'bg-white'
        }`}
      >
        <button
          className="btn dropdown-toggle w-100 bg-transparent border-0 py-3 px-1"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          {active || 'No Role selected'}
        </button>
        <ul className="dropdown-menu py-0 px-1px shadow">
          <li>
            <Link className="dropdown-item py-1px px-0" to="/">
              <div
                className={`d-flex w-100 flex-column py-19px px-27px ${
                  active === 'Agent' ? 'bg-ash-white' : ''
                }`}
                onClick={() => {
                  setActive('Agent');
                  setShowSelect(false);
                }}
              >
                <p
                  className={`${
                    active === 'Agent' ? 'text-blue-active' : 'text-primary'
                  } fs-13px mb-0`}
                >
                  Agent
                </p>
                <p className="text-primary ws-break-spaces fs-13px mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </Link>
          </li>
          <li>
            <Link className="dropdown-item px-0" to="/">
              <div
                className={`d-flex w-100 flex-column py-19px px-27px ${
                  active === 'Supervisor' ? 'bg-ash-white' : ''
                }`}
                onClick={() => {
                  setActive('Supervisor');
                  setShowSelect(false);
                }}
              >
                <p
                  className={`${
                    active === 'Supervisor' ? 'text-blue-active' : 'text-primary'
                  } fs-13px mb-0`}
                >
                  Supervisor
                </p>
                <p className="text-primary ws-break-spaces fs-13px mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </Link>
          </li>
          <li>
            <Link className="dropdown-item px-0" to="/">
              <div
                className={`d-flex w-100 flex-column py-19px px-27px ${
                  active === 'Administrator' ? 'bg-ash-white' : ''
                }`}
                onClick={() => {
                  setActive('Administrator');
                  setShowSelect(false);
                }}
              >
                <p
                  className={`${
                    active === 'Administrator' ? 'text-blue-active' : 'text-primary'
                  } fs-13px mb-0`}
                >
                  Administrator
                </p>
                <p className="text-primary ws-break-spaces fs-13px mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default CustomSelect;
