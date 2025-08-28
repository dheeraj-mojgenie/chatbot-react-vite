import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UnAssignedNumberData } from '../data';
import CheckboxTickChat from '../../../../../common/components/forms/CheckboxTIckChat';

function UnassignedNumbers({ setIsModalOpen }) {
  const [isDisabled, setIsDisabled] = useState(false);

  return (
    <>
      <tr>
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }}>
          <h4 className="fs-13px m-0 fw-500">Unassigned Numbers</h4>
        </th>
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
        <th className="p-3 border-bottom" style={{ backgroundColor: '#F5F8FC' }} />
      </tr>
      {UnAssignedNumberData.map((item) => (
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
            <span
              className="d-inline-block px-2 py-1 rounded fs-12px"
              style={{ color: '#333', border: '1px solid #CFCFDD' }}
            >
              Free
            </span>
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
                          e.preventDefault();
                          setIsModalOpen({ isVisible: true, type: 'delete-channel' });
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

export default UnassignedNumbers;
