import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../../store';

function PlanUpdationTable({ data, setIsModalOpen }) {
  const { setActivityLogPlanUpdationDetails } = useStore();
  return (
    <div>
      <div className="responsive-table">
        <table width="100%">
          <thead>
            <tr>
              <th className="p-3 ps-0 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">SID</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Tenant</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Current Plan</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">New Plan</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Changed On</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Amount</h4>
              </th>
              <th className="p-3 pe-0 py-2 border-bottom" />
            </tr>
          </thead>
          <tbody>
            {data?.map((item, index) => (
              <tr key={index}>
                <td
                  className="p-3 ps-0 border-bottom"
                  onClick={() => setActivityLogPlanUpdationDetails({ status: item?.status })}
                >
                  <Link
                    to={`/comm-admin-centre/plan-updation-details/${item.customer_id}`}
                    className="fs-13px fw-normal color-blue-active"
                  >
                    {item.customer_id}
                  </Link>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px fw-normal m-0">{item.tenant}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px fw-normal m-0">{item.currentPlan}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px fw-normal m-0">{item.newPlan}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px fw-normal m-0">{item.changedOn}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px fw-normal m-0">{item.amount}</p>
                </td>
                <td
                  className="p-3 pe-0"
                  align="right"
                  style={{ borderBottom: '1px solid #C8D2E1' }}
                >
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
                      <li
                        onClick={() => setActivityLogPlanUpdationDetails({ status: item?.status })}
                      >
                        <Link
                          className="dropdown-item py-2 bg-input-gray-hover text-primary"
                          to={`/comm-admin-centre/plan-updation-details/${item.customer_id}`}
                        >
                          View Details
                        </Link>
                      </li>
                      <li>
                        <a
                          className="dropdown-item py-2 bg-input-gray-hover text-primary"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            setIsModalOpen({ isVisible: true, type: 'invoice' });
                          }}
                        >
                          View Invoice
                        </a>
                      </li>
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default PlanUpdationTable;
