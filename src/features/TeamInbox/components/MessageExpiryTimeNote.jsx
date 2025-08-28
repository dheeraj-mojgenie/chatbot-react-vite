import React from 'react';

function MessageExpiryTimeNote() {
  return (
    <div className="text-center text-disable mt-4 mb-2">
      <a
        href="/#"
        onClick={(e) => {
          e.preventDefault();
        }}
        data-bs-toggle="tooltip"
        data-bs-title="info"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 15.75C12.7279 15.75 15.75 12.7279 15.75 9C15.75 5.27208 12.7279 2.25 9 2.25C5.27208 2.25 2.25 5.27208 2.25 9C2.25 12.7279 5.27208 15.75 9 15.75Z"
            stroke="#76787A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.4375 8.4375H9V12.375H9.5625"
            stroke="#76787A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.85938 6.60938C9.2477 6.60938 9.5625 6.29458 9.5625 5.90625C9.5625 5.51792 9.2477 5.20312 8.85938 5.20312C8.47105 5.20312 8.15625 5.51792 8.15625 5.90625C8.15625 6.29458 8.47105 6.60938 8.85938 6.60938Z"
            fill="#76787A"
          />
        </svg>
      </a>
      &nbsp; Current chat window will expires in 24 hours
    </div>
  );
}

export default MessageExpiryTimeNote;
