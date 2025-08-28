import React from 'react';
import { Link } from 'react-router-dom';

function UpgradeDowngradeTable({ Id, product, action, previousPlan, newPlan, date, status }) {
  return (
    <tr>
      <td className="p-3 ps-2" style={{ borderBottom: '1px solid #C3CEE9' }}>
        <Link to={`/comm-telephony/plans-billing/subscription/plan-details/${Id}`}>{Id}</Link>
      </td>
      <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
        {product}
      </td>
      <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
        {action}
      </td>
      <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
        {previousPlan}
      </td>
      <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
        {newPlan}
      </td>
      <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
        {date}
      </td>
      <td className="p-3 pe-2" style={{ borderBottom: '1px solid #C3CEE9' }}>
        {status === 'live' && (
          <span
            className="px-2 py-1 rounded fs-12px fw-normal"
            style={{ backgroundColor: '#D2F1FF' }}
          >
            Live
          </span>
        )}
        {status === 'processed' && (
          <span
            className="px-2 py-1 rounded fs-12px fw-normal"
            style={{ backgroundColor: '#FEE2AB', color: '#C25C13' }}
          >
            Processed
          </span>
        )}
      </td>
    </tr>
  );
}

export default UpgradeDowngradeTable;
