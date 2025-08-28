import React, { useState } from 'react';
import { DidNumberData } from '../data';
import CheckboxTickChat from '../../../../../common/components/forms/CheckboxTIckChat';
import PaginationNew from '../../tenant/PaginationNew';

function DidAllNumberTabContent({ setIsModalOpen }) {
  const [isDisabled, setIsDisabled] = useState(false);
  return (
    <div>
      <div className="responsive-table">
        <table width="100%">
          <thead>
            <tr>
              <th className="p-3 py-2 ps-0 border-bottom">
                <h4 className="fs-13px m-0 fw-500">DID Number</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px m-0 fw-500">Number Type</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px m-0 fw-500">Location</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px m-0 fw-500">Voice/SMS</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px m-0 fw-500">Assigned For</h4>
              </th>
              <th className="p-3 py-2 pe-0 border-bottom" />
            </tr>
          </thead>
          <tbody>
            {DidNumberData.map((item, index) => (
              <tr key={index}>
                <td className="p-3 ps-0 border-bottom">
                  <p className="m-0 fs-13px">{item.number}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.type}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.location}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.voiceSms}</p>
                </td>
                <td className="p-3 border-bottom">
                  {item.assignedFor === 'verification' && (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px"
                      style={{ color: '#7C5430', backgroundColor: '#F4CBAE' }}
                    >
                      Verification
                    </span>
                  )}
                  {item.assignedFor === 'sales' && (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px"
                      style={{ color: '#413AC9', backgroundColor: '#C9C4F9' }}
                    >
                      Sales
                    </span>
                  )}
                  {item.assignedFor === 'support' && (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px"
                      style={{ color: '#398870', backgroundColor: '#0FA77933' }}
                    >
                      Support
                    </span>
                  )}
                  {item.assignedFor === 'free' && (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px"
                      style={{ color: '#333', border: '1px solid #CFCFDD' }}
                    >
                      Free
                    </span>
                  )}
                </td>
                <td className="p-3 pe-0 border-bottom">
                  <div className="d-flex align-items-center gap-4 justify-content-end">
                    <div>
                      {item.assignedFor === 'verification' ? (
                        <span className="pe-none opacity-50">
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
                        </span>
                      ) : (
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
                    {item.assignedFor === 'verification' ? (
                      <div style={{ opacity: '0', pointerEvents: 'none' }}>
                        <button type="button" className="border-0 bg-white p-0 m-0">
                          <img src="/tenant/delete.svg" alt="" />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <button
                          type="button"
                          className="border-0 bg-white p-0 m-0"
                          onClick={() => {
                            setIsModalOpen({ isVisible: true, type: 'delete-channel' });
                          }}
                        >
                          <img src="/tenant/delete.svg" alt="" />
                        </button>
                      </div>
                    )}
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
                            <a
                              className="dropdown-item py-2 bg-input-gray-hover text-primary"
                              href="#/"
                            >
                              Assign/Unassign Number
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2">
        <PaginationNew />
      </div>
    </div>
  );
}

export default DidAllNumberTabContent;
