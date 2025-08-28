import React from 'react';

function UsageSummaryTable({ data }) {
  return (
    <div className="responsive-table">
      <table width="100%">
        <thead>
          <tr>
            <th className="p-3 ps-0 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Virtual Number</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Call Rate</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Pulse</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Quantity</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Total Call Duration</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Total Recording Duration</h4>
            </th>
            <th className="p-3 pe-0 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Total Price</h4>
            </th>
          </tr>
        </thead>
        <tbody>
          {data?.map((item, index) => (
            <tr key={index}>
              <td className="p-3 ps-0 border-bottom">
                <p className="fs-13px m-0">{item.virtualNumber}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px m-0">{item.callRate}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px m-0">{item.pulse}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px m-0">{item.quantity}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px m-0">{item.callDuration}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px m-0">{item.recordingDuration}</p>
              </td>
              <td className="p-3 pe-0 border-bottom">
                <p className="fs-13px m-0">{item.totalPrice}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsageSummaryTable;
