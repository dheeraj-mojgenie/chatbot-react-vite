import React, { useEffect, useState } from 'react';
import normalize from 'json-api-normalizer';

function AssignedAgent({ isAggentAssigned, selectedSession, aggents, onClick }) {
  const [agentName, setAgentName] = useState('');

  useEffect(() => {
    if (selectedSession?.attributes?.current_agent_id) {
      setAgentName(
        normalize(aggents)?.users[selectedSession?.attributes?.current_agent_id]?.attributes
          ?.displayName
      );
    } else if (isAggentAssigned?.data?.attributes?.current_agent_id) {
      setAgentName(
        normalize(aggents)?.users[isAggentAssigned?.data?.attributes?.current_agent_id]?.attributes
          ?.displayName
      );
    }
  }, [isAggentAssigned, aggents, selectedSession]);
  return (
    <div
      id="assignedAgent"
      className={`d-flex gap-2 align-items-center pe-3 ${
        selectedSession?.attributes?.current_agent_id ||
        isAggentAssigned?.data?.attributes?.contact_id === selectedSession?.attributes?.contact_id
          ? ''
          : 'd-none'
      }`}
      onClick={onClick}
    >
      <div role="button">
        <img
          // data-bs-toggle="modal"
          // data-bs-target="#assignmodal"
          src="/assets/assigned-account.svg"
          alt=""
        />
      </div>
      <div className="d-flex flex-column">
        <p className="mb-0 text-secondary fs-11px d-none d-md-block">Assigned to</p>
        <a
          href="/#"
          onClick={(e) => {
            e.preventDefault();
          }}
          // data-bs-toggle="modal"
          // data-bs-target="#AccoundModal"
          className="mb-0 text-secondary fs-13px fw-medium text-light-dark"
        >
          Account{' '}
          <span>
            ,{' '}
            {/* {(aggents?.data?.length > 0 &&
              normalize(aggents)?.users[selectedSession?.attributes?.current_agent_id]?.attributes
                ?.displayName) ||
              (isAggentAssigned?.data?.attributes?.current_agent_id &&
                normalize(aggents)?.users[isAggentAssigned?.data?.attributes?.current_agent_id]
                  ?.attributes?.displayName)} */}
            {agentName || ''}
          </span>
        </a>
      </div>
    </div>
  );
}

export default AssignedAgent;
