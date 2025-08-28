import React, { useEffect, useState } from 'react';
import SelectSearch from '../../../common/components/forms/SelectSearch';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';
import { AssignChatSession } from '../../../common/api-collection/OmniBoxSessions/AssignChatSession';

function Assignmodal({
  setAssignedToData,
  assignedToData,
  setToastAction,
  agentsList,
  selectedSession,
  setIsAggentAssigned,
}) {
  const [isAssigning, setIsAssigning] = useState(false);

  const [agentListOptions, setAgentListOptions] = useState([
    { value: 'select', label: 'Select', isDisabled: true },
  ]);

  const [selectedOption, setSelectedOption] = useState({
    group: {},
    agent: {},
  });

  const handleAssign = () => {
    setIsAssigning(true);

    const data = {
      type: 'chat_sessions',
      id: parseInt(selectedSession?.id, 10),
      attributes: {
        agent_id: parseInt(selectedOption?.agent?.value, 10),
      },
    };

    AssignChatSession('chat', selectedSession?.id, data)
      ?.then((response) => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Conversation has been assigned to the group-Account and ${selectedOption?.agent?.label}`,
        });
        setAssignedToData({ ...assignedToData, isAssiged: true });
        setIsAggentAssigned(response);
      })
      ?.catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while Saving the Widget!',
        });
      })
      ?.finally(() => {
        setIsAssigning(false);
        setSelectedOption({
          group: {},
          agent: {},
        });
        setAssignedToData({ isVisible: false });
      });
  };

  useEffect(() => {
    if (agentsList?.data?.length > 0) {
      agentsList?.data?.map((agent) => {
        // setAgentListOptions(()[
        //   ...agentListOptions,
        //   { value: agent?.id, label: agent?.attributes?.display_name },
        // ]);
        setAgentListOptions((prevArray) => [
          ...prevArray,
          { value: agent?.id, label: agent?.attributes?.display_name },
        ]);
        return null;
      });
    }
  }, [agentsList]);

  if (assignedToData?.isVisible) {
    return (
      <>
        <div
          className="modal show"
          id="assignmodal"
          style={assignedToData?.isVisible ? { display: 'block' } : {}}
        >
          <div className="modal-dialog modal-dilog-custome">
            <div className="modal-content p-3 border-0">
              {/* <!-- Modal body --> */}
              <div className="modal-body">
                <div className="agent-assign-box">
                  <div className="d-flex flex-column flex-lg-row gap-3">
                    {/* <!-- select a group --> */}
                    <div>
                      {/* <!-- select a group --> */}
                      <div className="agent-group">
                        <div className="d-flex gap-2 align-items-center mb-3">
                          <img src="/assets/agent-group.svg" alt="" />
                          <div className="agent-head text-primary fw-medium">Group</div>
                        </div>
                        <div style={{ minWidth: '220px' }}>
                          <SelectSearch
                            placeholder="Select a Group"
                            setAssignedToData={setAssignedToData}
                            assignedToData={assignedToData}
                            type="group"
                            options={[{ value: 1, label: 'group-Account' }]}
                            selectedOption={selectedOption}
                            setSelectedOption={setSelectedOption}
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
                      <div style={{ minWidth: '220px' }}>
                        <SelectSearch
                          //
                          placeholder="Select an Agent"
                          setAssignedToData={setAssignedToData}
                          assignedToData={assignedToData}
                          type="agent"
                          options={agentListOptions}
                          selectedOption={selectedOption}
                          setSelectedOption={setSelectedOption}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* <!-- Modal footer --> */}
              <div className="modal-footer d-flex justify-content-start border-0">
                <button
                  type="button"
                  id="assignedAgentSubmit"
                  className="btn bg-disable-btn text-disable  border-0 fw-medium fs-14px text-white px-20px py-10px astro-PCYRSRMO"
                  onClick={() => {
                    handleAssign();
                  }}
                  disabled={isAssigning}
                >
                  {isAssigning ? 'Assigning' : 'Assign'}
                </button>

                <ButtonWhiteModalCancel
                  text="cancel"
                  onCancel={() => {
                    setSelectedOption({
                      group: {},
                      agent: {},
                    });
                    setAssignedToData({ isVisible: false });
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop show" />
      </>
    );
  }
  return null;
}

export default Assignmodal;
