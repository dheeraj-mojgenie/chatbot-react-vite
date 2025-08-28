import moment from 'moment';
import React from 'react';

function UnderLyingDatatable({
  updateKey,
  reportDate = '',
  totalCalls = '',
  answeredCalls,
  bouncedCalls,
  callRate = '',
  connectedCalls,
  failedCalls,
}) {
  return (
    <tr className="vendor-table" key={updateKey}>
      <td>{moment(reportDate).format('MM-DD-YYYY')}</td>
      <td>{totalCalls}</td>
      <td style={{ display: answeredCalls === undefined ? 'none' : 'table-cell' }}>
        {answeredCalls}
      </td>
      <td style={{ display: connectedCalls === undefined ? 'none' : 'table-cell' }}>
        {connectedCalls}
      </td>
      <td style={{ display: bouncedCalls === undefined ? 'none' : 'table-cell' }}>
        {bouncedCalls}
      </td>
      <td style={{ display: failedCalls === undefined ? 'none' : 'table-cell' }}>{failedCalls}</td>
      <td>{callRate}</td>
    </tr>
  );
}

export default UnderLyingDatatable;
