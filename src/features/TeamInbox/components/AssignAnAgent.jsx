import React from 'react';
import SelectSearch from '../../../common/components/forms/SelectSearch';

function AssignAnAgent({ isAggentAssigned, selectedSession, onClick }) {
  return (
    <div
      id="assignAgentBtn"
      className={`dropdown more ${
        selectedSession?.attributes?.current_agent_id ||
        isAggentAssigned?.data?.attributes?.contact_id === selectedSession?.attributes?.contact_id
          ? 'd-none'
          : ''
      }`}
      data-bs-toggle="tooltip"
      data-bs-placement="top"
      title="Assign to agent/group"
    >
      <a
        href="/#"
        onClick={(e) => {
          e.preventDefault();
          onClick();
        }}
        className={`btn-agent rounded text-primary p-7px d-flex align-items-center me-0 me-lg-3 ${
          selectedSession?.attributes?.current_agent_id ||
          isAggentAssigned?.data?.attributes?.contact_id === selectedSession?.attributes?.contact_id
            ? 'd-none'
            : ''
        }`}
        // data-bs-toggle="modal"
        // data-bs-target="#assignmodal"
      >
        <img className="icon-svg" src="/assets/assign-agent.svg" alt="" />
      </a>

      <ul
        id="agent-wrap"
        className="dropdown-menu dropdown-menu-end agent-dropdown p-25px mt-2 rounded-3"
        // id="dropdown-assign-agent"
        aria-labelledby="dropdownMenuLink"
      >
        <div className="agent-assign-box">
          <div className="d-flex flex-column flex-lg-row gap-3 gap-lg-5">
            <div>
              {/* <!-- select a group --> */}
              <div className="agent-group">
                <div className="d-flex gap-2 align-items-center mb-3">
                  <img src="/assets/agent-group.svg" alt="" />
                  <div className="agent-head text-primary fw-medium">Group</div>
                </div>
                <div style={{ minWidth: '200px' }}>
                  <SelectSearch
                    //
                    placeholder="Select a Group"
                  />
                </div>
              </div>
            </div>

            {/* <!-- select an agent --> */}
            <div className="agent-group">
              <div className="d-flex gap-2 align-items-center mb-3">
                <img src="/assets/agent-user.svg" alt="" />
                <div className="agent-head text-primary mt-0 mt-lg-0 fw-500">Agent</div>
              </div>
              <div style={{ minWidth: '200px' }}>
                <SelectSearch
                  //
                  placeholder="Select an Agent"
                />
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-start border-0 mt-5" />
        </div>
      </ul>
    </div>
  );
}

export default AssignAnAgent;
