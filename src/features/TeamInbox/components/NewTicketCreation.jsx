import React from 'react';
import moment from 'moment';

import NewlyAddedLabel from './NewlyAddedLabel';

function NewTicketCreation({ selectedSession, agentDetails }) {
  return (
    <div
      id="ticketListingChat"
      className={`${
        selectedSession?.resolvedAt || selectedSession?.attributes?.resolved_at ? '' : 'd-none'
      }`}
    >
      {/* <!-- Add label section starts --> */}
      <div
        className="d-flex flex-column flex-md-row gap-2 align-items-center justify-content-center mt-4 mb-4"
        // style={{ marginBottom: '25px' }}
      >
        <div>
          Conversation was resolved by{' '}
          <span className="text-primary fw-500">{agentDetails?.attributes?.display_name},</span>{' '}
          {selectedSession?.resolvedAt &&
            moment(selectedSession?.resolvedAt).format('DD-MM-YYYY hh:mm A')}
          {selectedSession?.attributes?.resolved_at &&
            moment(selectedSession?.attributes?.resolved_at).format('DD-MM-YYYY hh:mm A')}
        </div>

        <a
          data-bs-toggle="modal"
          data-bs-target="#addLabelModal"
          className="add-label-btn"
          href="/#"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          Add label
        </a>
      </div>
      {/* <!-- Add label section ends --> */}

      {/* <!-- newly added label starts --> */}
      <NewlyAddedLabel />
      {/* <!-- newly added label ends --> */}

      <div className="d-flex align-items-center justify-content-center mt-4 d-none">
        <div>
          Ticket created for the conversation
          <a
            className="fw-500"
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            {' '}
            #EBAP-1234
          </a>
          , 12.00 AM
        </div>
      </div>
    </div>
  );
}

export default NewTicketCreation;
