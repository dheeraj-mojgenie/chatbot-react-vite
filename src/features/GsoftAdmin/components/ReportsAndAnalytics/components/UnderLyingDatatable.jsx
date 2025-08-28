/* eslint-disable react/destructuring-assignment */
import React from 'react';

function UnderLyingDatatable(Props) {
  return (
    <tr className="vendor-table">
      <td>{Props.reportDate}</td>

      <td>{Props.totalCalls}</td>
      <td>{Props.answeredCalls}</td>

      <td>{Props.bouncedCalls}</td>
      <td>{Props.callRate}</td>
    </tr>
  );
}

export default UnderLyingDatatable;
