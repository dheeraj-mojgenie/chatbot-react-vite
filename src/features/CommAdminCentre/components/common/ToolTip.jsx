import React, { useState } from 'react';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

function ToolTip({ id, title, position, message, icon, children, copyToClipboard }) {
  const [messageState, setMessageState] = useState(title);
  return (
    <button
      type="button"
      className="btn p-0"
      data-bs-toggle="tooltip"
      data-bs-placement={position || 'top'}
      data-bs-html="true"
      data-bs-title={messageState}
      onClick={() => {
        setMessageState(message);
        copyToClipboard();
      }}
      data-tooltip-id={`tooltip-${id}`}
    >
      {icon ? <img className="px-1" src={icon} alt="" /> : ''}
      {children}
      <Tooltip id={`tooltip-${id}`} content={title} place="top" />
    </button>
  );
}

export default ToolTip;
