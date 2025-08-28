import React from 'react';
import { VerificationHistoryData } from '../data';

function VerificationHistoryTable() {
  return (
    <div className="responsive-table">
      <table width="100% ">
        <thead>
          <tr>
            <td className="p-3 ps-0 py-2 border-bottom">
              <h4 className="m-0 fw-500 fs-13px">SID</h4>
            </td>
            <td className="p-3 py-2 border-bottom">
              <h4 className="m-0 fw-500 fs-13px">Tenant Name</h4>
            </td>
            <td className="p-3 py-2 border-bottom">
              <h4 className="m-0 fw-500 fs-13px">Tenant Number</h4>
            </td>
            <td className="p-3 py-2 border-bottom">
              <h4 className="m-0 fw-500 fs-13px">Registered On</h4>
            </td>
            <td className="p-3 py-2 border-bottom">
              <h4 className="m-0 fw-500 fs-13px">Status</h4>
            </td>
            <td className="p-3 py-2 border-bottom">
              <h4 className="m-0 fw-500 fs-13px">Verified On</h4>
            </td>
            <td className="p-3 pe-0 py-2 border-bottom">
              <h4 className="m-0 fw-500 fs-13px">Verified With </h4>
            </td>
          </tr>
        </thead>
        <tbody>
          {VerificationHistoryData.map((item, index) => (
            <tr key={index}>
              <td className="p-3 ps-0 border-bottom">
                <p className="m-0 fs-13px">{item.sidNumber}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="m-0 fs-13px">{item.tenantName}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="m-0 fs-13px">{item.tenantNumber}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="m-0 fs-13px">{item.registeredOn}</p>
              </td>
              <td className="p-3 border-bottom">
                {item.status === 'verified' && (
                  <p
                    className="d-inline-block px-2 py-1 fs-12px m-0 rounded-2"
                    style={{ color: '#398870', backgroundColor: '#0FA77933' }}
                  >
                    Verified
                  </p>
                )}
                {item.status === 'unverified' && (
                  <p
                    className="d-inline-block px-2 py-1 fs-12px m-0 rounded-2"
                    style={{ color: '#454A5F', backgroundColor: '#E5E7EF' }}
                  >
                    Unverified
                  </p>
                )}
                {item.status === 'failed' && (
                  <p
                    className="d-inline-block px-2 py-1 fs-12px m-0 rounded-2"
                    style={{ color: '#991616', backgroundColor: '#F7D9D9' }}
                  >
                    Failed
                  </p>
                )}
              </td>
              <td className="p-3 border-bottom">
                <p className="m-0 fs-13px">{item.verifiedOn}</p>
              </td>
              <td className="p-3 border-bottom pe-0">
                <p className="m-0 fs-13px">{item.verifiedWith}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VerificationHistoryTable;
