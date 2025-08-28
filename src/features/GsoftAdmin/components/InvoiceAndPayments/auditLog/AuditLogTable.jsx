import React from 'react';

function AuditLogTable({ data, isLoading }) {
  return (
    <div className="responsive-table">
      <table width="100%">
        <tr>
          <td className="border-bottom p-3 ps-0">
            <h4 className="fs-13px fw-500 m-0">Activity Date</h4>
          </td>
          <td className="border-bottom p-3">
            <h4 className="fs-13px fw-500 m-0">Performed By</h4>
          </td>
          <td className="border-bottom p-3">
            <h4 className="fs-13px fw-500 m-0">Activity</h4>
          </td>
          <td className="border-bottom p-3 pe-0" />
        </tr>
        {!isLoading &&
          data?.map((item) => (
            <tr>
              <td className="p-3 border-bottom ps-0">
                <p className="m-0 fs-13px ">{item.activityDate}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="m-0 fs-13px ">{item.performedBy}</p>
              </td>

              <td className="p-3 border-bottom">
                <p className="m-0 fs-13px ">
                  {item.content}{' '}
                  <a
                    className="color-blue-active"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {item.invoiceNo}
                  </a>{' '}
                  <span>{item.contentEnd}</span>
                  <a
                    className="color-blue-active"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {' '}
                    {item.tenantNo}
                  </a>
                </p>
              </td>

              <td className="p-3 border-bottom pe-0" align="right">
                <div className="d-flex align-items-center gap-3 justify-content-end d-none">
                  <div className="dropdown">
                    <button
                      className="border-0 p-0 bg-transparent"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img src="/campaign-agent/vertical-three-dot.svg" alt="" />
                    </button>
                    <ul className="dropdown-menu p-2">
                      <li>
                        <a className="dropdown-item px-3 py-2" href="#/">
                          Activity
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </td>
            </tr>
          ))}
      </table>
    </div>
  );
}

export default AuditLogTable;
