import React from 'react';

function DynamicTable({ data }) {
  if (!data) {
    return <div className="p-3">No data available</div>;
  }

  const bodyKeys = data.body && data.body.length > 0 ? Object.keys(data.body[0]) : [];

  return (
    <div className="responsive-table">
      <table width="100%">
        <tr>
          {data.header?.map((item, index) => (
            <th className="border-bottom p-3" style={{ backgroundColor: '#f1f3fb' }} key={index}>
              <h4 className="m-0 fw-500 fs-13px">{item}</h4>
            </th>
          ))}
        </tr>
        {data.body?.map((item, rowIndex) => (
          <tr key={rowIndex}>
            {bodyKeys.map((key, cellIndex) => (
              <td className="border-bottom p-3" key={`${rowIndex}-${cellIndex}`}>
                <p className="fs-13px m-0">{item[key]}</p>
              </td>
            ))}
          </tr>
        ))}
        <tr>
          {data.footer?.map((item, index) => (
            <th className="border-bottom p-3" style={{ backgroundColor: '#EFFBFD' }} key={index}>
              <h4 className="m-0 fw-500 fs-13px">{item}</h4>
            </th>
          ))}
        </tr>
      </table>
    </div>
  );
}

export default DynamicTable;
