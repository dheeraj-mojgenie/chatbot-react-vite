import React from 'react';

function UnderLyingAverageDatatable({ name = '', callCount = '', averageWaitTime }) {
  return (
    <tr className="vendor-table">
      <td>{name}</td>
      <td>{callCount}</td>
      <td>{averageWaitTime}</td>
    </tr>
  );
}

export default UnderLyingAverageDatatable;
