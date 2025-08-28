import React from 'react';
import '../../../../styles/scss/components/dashboard/agent-tab-table-item.scss';

function AgentTabTableItem({ agent, status, time, lastOn, color, liveTime }) {
  return (
    <tr className="agent__table__item">
      <td className="px-3 py-3">
        <img className="me-3" src="/dashboard/drag__icon.svg" alt="" />
        {agent}
      </td>
      <td className="px-3 py-3">
        <span className={`tag__dots me-2 d-inline-block bg-${color}`} />
        {status}
      </td>
      <td className="px-3 py-3">
        {liveTime === true ? <span className="color-blue-active">{time}</span> : time}
      </td>
      <td className="px-3 py-3">{lastOn}</td>
    </tr>
  );
}

export default AgentTabTableItem;
