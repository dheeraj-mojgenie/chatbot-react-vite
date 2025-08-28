import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { VerificationNumberData } from '../data';
import CheckboxTickChat from '../../../../../common/components/forms/CheckboxTIckChat';

function VerificationNumber({ setIsModalOpen }) {
  const [isDisabled, setIsDisabled] = useState(false);

  return (
    <>
      <tr>
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }}>
          <h4 className="fs-13px m-0 fw-500">Verification Number</h4>
        </th>
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
      </tr>
      {VerificationNumberData.map((item) => (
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
                style={{
                  color: '#7C5430',
                  backgroundColor: '#F4CBAE',
                  border: '1px solid #F4CBAE',
                }}
              >
                Verification
              </span>
              <div
                className="dropdown-menu p-3 border-bottom rounded bg-white"
                aria-labelledby="dropdownMenuLink"
                style={{ width: '218px' }}
              >
                <div className="mt-2">
                  <div className="d-flex gap-3">
                    <div>
                      <img src="/tenant/danger-icon.svg" alt="" />
                    </div>
                    <div>
                      <p className="fs-13px m-0">
                        You cannot change this number directly from here. You can only replace the
                        current number with new one.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="p-3 border-bottom pe-0">
            <div className="d-flex align-items-center gap-4 justify-content-end">
              <div>
                {item.assignedFor === 'verification' && (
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
                )}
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

export default VerificationNumber;
