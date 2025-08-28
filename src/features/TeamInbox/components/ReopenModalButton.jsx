import React from 'react';

function ReopenModalButton({ setReopenConversationData, selectedSession }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
      }}
      id="reopenModalBtn"
      className={`bg-black d-flex align-items-center text-white px-4 py-12px rounded ${
        selectedSession?.attributes?.resolver_id || selectedSession?.state === 'resolved'
          ? ''
          : 'd-none'
      }`}
      onClickCapture={() => {
        setReopenConversationData({ type: 'reopen', isVisible: true });
      }}
    >
      <i className="me-2">
        <span>
          <img className="rounded-circle" src="/assets/reopen.svg" alt="# " />
        </span>
      </i>
      <span className="d-none d-md-block">Reopen</span>
    </button>
  );
}

export default ReopenModalButton;
