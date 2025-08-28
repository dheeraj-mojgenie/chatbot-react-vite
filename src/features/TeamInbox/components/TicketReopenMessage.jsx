import React from 'react';

function TicketReopenMessage({ selectedSession, agentDetails }) {
  return (
    <div
      id="ticketReopenChat"
      className={`d-flex align-items-center justify-content-center mt-3 mb-4 ${
        selectedSession?.reopendAt ? '' : 'd-none'
      }`}
    >
      <p className="text-primary mb-0">
        Conversation was reopened by{' '}
        <span className="fw-medium">{agentDetails?.attributes?.display_name}</span>{' '}
        {/* {selectedSession?.reopendAt &&
          moment(selectedSession?.reopendAt)?.format('HH-MM-YYYY hh:mm A')} */}
      </p>
    </div>
  );
}

export default TicketReopenMessage;
