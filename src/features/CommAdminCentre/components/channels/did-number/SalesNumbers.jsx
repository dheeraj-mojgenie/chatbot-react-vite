import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SalesNumberData } from '../data';
import CheckboxTickChat from '../../../../../common/components/forms/CheckboxTIckChat';

function SalesNumbers({
  setIsModalOpen,
  ValidationClickHandler,
  validate,
  SalesClickHandler,
  sales,
  SupportClickHandler,
  support,
}) {
  const [isDisabled, setIsDisabled] = useState(false);

  return (
    <>
      <tr>
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }}>
          <h4 className="fs-13px m-0 fw-500">Sales Numbers</h4>
        </th>
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
      </tr>
      {SalesNumberData.map((item) => (
        <tr>
          <td className="p-3 border-bottom ps-0">
            <p className="fs-13px m-0">{item.number}</p>
          </td>
          <td className="p-3 border-bottom">
            <p className="fs-13px m-0">{item.type}</p>
          </td>
          <td className="p-3 border-bottom">
            <p className="fs-13px m-0">{item.location}</p>
          </td>
          <td className="p-3 border-bottom">
            <p className="fs-13px m-0">{item.voiceSms}</p>
          </td>
          <td className="p-3 border-bottom">
            <div className="dropdown">
              <span
                className="d-inline-block px-2 py-1 rounded fs-12px cursor-pointer did-badge"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{ color: '#413AC9', backgroundColor: '#C9C4F9' }}
              >
                Sales
              </span>
              <div
                className="dropdown-menu p-3 border-bottom rounded bg-white"
                aria-labelledby="dropdownMenuLink"
                style={{ width: '218px' }}
              >
                <p className="fs-13px m-0 mb-3">Assign selected number 456-2345031 for</p>
                <button
                  type="button"
                  className="d-flex align-items-center justify-content-between px-3 py-2 rounded mb-2 border-0 w-100"
                  style={{ backgroundColor: `${validate === false ? '#EBF0F4' : '#645DF6'}` }}
                  onClick={(e) => {
                    e.preventDefault();
                    ValidationClickHandler();
                  }}
                >
                  <div>
                    <p className={`fs-13px m-0 ${validate === true && 'text-white'}`}>Validation</p>
                  </div>
                  {validate === true && (
                    <div>
                      <img src="/tenant/blue-tick-white-bg.svg" alt="" />
                    </div>
                  )}
                </button>
                <button
                  type="button"
                  className="d-flex align-items-center justify-content-between px-3 py-2 rounded mb-2 border-0 w-100"
                  style={{ backgroundColor: `${sales === false ? '#EBF0F4' : '#645DF6'}` }}
                  onClick={(e) => {
                    e.preventDefault();
                    SalesClickHandler();
                  }}
                >
                  <div>
                    <p className={`fs-13px m-0 ${sales === true && 'text-white'}`}>Sales</p>
                  </div>
                  {sales === true && (
                    <div>
                      <img src="/tenant/blue-tick-white-bg.svg" alt="" />
                    </div>
                  )}
                </button>
                <button
                  type="button"
                  className="d-flex align-items-center justify-content-between px-3 py-2 rounded mb-2 border-0 w-100"
                  style={{ backgroundColor: `${support === false ? '#EBF0F4' : '#645DF6'}` }}
                  onClick={(e) => {
                    e.preventDefault();
                    SupportClickHandler();
                  }}
                >
                  <div>
                    <p className={`fs-13px m-0 ${support === true && 'text-white'}`}>Support</p>
                  </div>
                  {support === true && (
                    <div>
                      <img src="/tenant/blue-tick-white-bg.svg" alt="" />
                    </div>
                  )}
                </button>
                <button
                  type="button"
                  className="d-flex align-items-center gap-2 px-3 py-2 rounded border-0 w-100 did-unassign-button"
                  style={{ backgroundColor: '#FFEFEF' }}
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <div>
                    <img src="/tenant/close-red.svg" alt="" />
                  </div>
                  <div>
                    <p className="fs-13px m-0" style={{ color: '#D21E1E' }}>
                      Unassign Number
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </td>
          <td className="p-3 border-bottom pe-0">
            <div className="d-flex align-items-center gap-4 justify-content-end">
              <div>
                <CheckboxTickChat
                  checkid="activeId"
                  title=""
                  active={isDisabled}
                  onChange={() => {}}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsDisabled(!isDisabled);
                  }}
                />
              </div>
              <div>
                <button
                  type="button"
                  className="border-0 bg-white p-0 m-0"
                  onClick={(e) => {
                    setIsModalOpen({ isVisible: true, type: 'delete-channel' });
                    e.preventDefault();
                  }}
                >
                  <img src="/tenant/delete.svg" alt="" />
                </button>
              </div>
              <div>
                <div className="dropdown">
                  <button
                    className="p-0 bg-transparent border-0"
                    type="button"
                    id="dropdownMenuButton1"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img src="/campaign-agent/vertical-three-dot.svg" alt="" />
                  </button>
                  <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuButton1">
                    <li>
                      <Link
                        to="/comm-admin-centre/channel"
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                      >
                        View Profile
                      </Link>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Edit
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Deactivate
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Restrict
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                        href="#/"
                        onClick={(e) => {
                          setIsModalOpen({ isVisible: true, type: 'delete-channel' });
                          e.preventDefault();
                        }}
                      >
                        Delete
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

export default SalesNumbers;
