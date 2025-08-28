/* eslint-disable function-paren-newline */
import React, { useEffect, useState } from 'react';
import AgentsTab from './AgentsTab';
import GroupTab from './GroupTab';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import Checkbox from '../../../GsoftAdmin/components/Common/Checkbox';
import '../../../../styles/scss/components/dashboard/agent-group-activity-sevtion.scss';

function AgentGroupActivitySection() {
  const [activeMainTab, setActiveMainTab] = useState('agent');
  const [activeSwitcher, setActiveSwitcher] = useState('agents');
  const [agentSearchTerm, setAgentSearchTerm] = useState('');
  const [groupsSearchTerm, setGroupsSearchTerm] = useState('');
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [globalFilter, setGlobalFilter] = useState({
    selectedAgents: [],
    selectedGroups: [],
  });

  const agentsData = [
    { id: 'agent_1', name: 'Marvin McKinney' },
    { id: 'agent_2', name: 'Ronald Richards' },
    { id: 'agent_3', name: 'Dianne Russell' },
    { id: 'agent_4', name: 'Theresa Webb' },
    { id: 'agent_5', name: 'Floyd Miles' },
    { id: 'agent_6', name: 'Kevin Roosvelt' },
  ];

  const groupsData = [
    { id: 'group_1', name: 'Porsche' },
    { id: 'group_2', name: 'Ford' },
    { id: 'group_3', name: 'General Motors' },
    { id: 'group_4', name: 'Toyota' },
    { id: 'group_5', name: 'Tesla' },
    { id: 'group_6', name: 'Honda' },
  ];

  useEffect(() => {
    const newGlobalFilter = {
      selectedAgents,
      selectedGroups,
    };
    setGlobalFilter(newGlobalFilter);
  }, [selectedAgents, selectedGroups]);

  const handleMainTabClick = (tabType) => {
    setActiveMainTab(tabType);
  };

  const handleSwitcherClick = (switcherType) => {
    setActiveSwitcher(switcherType);
  };

  const handleAgentSelection = (agentId) => {
    setSelectedAgents((prev) => {
      if (prev.includes(agentId)) {
        const filtered = prev.filter((id) => id !== agentId);
        return filtered;
      }
      const newArray = [...prev, agentId];
      return newArray;
    });
  };

  const handleGroupSelection = (groupId) => {
    setSelectedGroups((prev) => {
      if (prev.includes(groupId)) {
        const filtered = prev.filter((id) => id !== groupId);
        return filtered;
      }
      const newArray = [...prev, groupId];
      return newArray;
    });
  };

  const filteredAgents = agentsData.filter((agent) =>
    agent.name.toLowerCase().includes(agentSearchTerm.toLowerCase())
  );

  const filteredGroups = groupsData.filter((group) =>
    group.name.toLowerCase().includes(groupsSearchTerm.toLowerCase())
  );
  return (
    <div className="bg-white rounded shadow-3 p-4">
      <div className="agent__group__activity__tab__scetion">
        <div className="d-flex align-items-center justify-content-between agent__group__activity__tab__scetion__inner">
          <div>
            <ul className="agent__group__activity__tab__header d-flex align-items-center">
              <li
                className={`fs-13px fw-500 me-4 ${activeMainTab === 'agent' ? 'active' : ''}`}
                onClick={() => handleMainTabClick('agent')}
              >
                Agent Activity
              </li>
              <li
                className={`fs-13px fw-500 ${activeMainTab === 'group' ? 'active' : ''}`}
                onClick={() => handleMainTabClick('group')}
              >
                Group Activity
              </li>
            </ul>
          </div>
          <div className="d-flex align-items-center gap-3 agent__activity__tab__div_selectbox__outer">
            <div
              className={`d-flex align-items-centr gap-3 agent__activity__tab__divs ${
                activeMainTab === 'group' ? 'd-none' : ''
              }`}
            >
              <div>
                <ul className="agent__group__switcher d-flex">
                  <li
                    className={`d-flex align-items-center justify-content-center ${
                      activeSwitcher === 'agents' ? 'active' : ''
                    }`}
                    onClick={() => handleSwitcherClick('agents')}
                  >
                    Agents
                  </li>
                  <li
                    className={`d-flex align-items-center justify-content-center ${
                      activeSwitcher === 'groups' ? 'active' : ''
                    }`}
                    onClick={() => handleSwitcherClick('groups')}
                  >
                    Groups
                  </li>
                </ul>
              </div>
              <div>
                <ul className="incoming__outgoing__tab">
                  <li>
                    <img src="/dashboard/outgoing__icon.svg" alt="" />
                    <span className="fs-13px fw-500 text-primary">1</span>
                  </li>
                  <li>
                    <img src="/dashboard/incoming__icon.svg" alt="" />
                    <span className="fs-13px fw-500 text-primary">0</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="all__agent__selectbox__outer">
              <div
                className={`all__agent__selectbox ${activeSwitcher === 'groups' ? 'd-none' : ''}`}
              >
                <div className="dropdown agent__group__dropdown__wrap">
                  <div
                    className="form-control bg-white d-flex align-items-center justify-content-between agent__group__dropdown"
                    type="button"
                    id="dropdownMenuButton1"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                    aria-expanded="false"
                  >
                    <span className="fs-13px">All Agents</span>
                    <span>
                      <img src="/dashboard/dropdown__arrow.svg" alt="" />
                    </span>
                  </div>
                  <ul
                    className="dropdown-menu dropdown-menu-end shadow-4 border-0"
                    aria-labelledby="dropdownMenuButton1"
                  >
                    <li className="px-3 mb-1">
                      <SearchWithBorder
                        placeholderText="Search agents"
                        searchTerm={agentSearchTerm}
                        onChange={(e) => {
                          setAgentSearchTerm(e.target.value);
                        }}
                        clearBtn={(e) => setAgentSearchTerm(e)}
                      />
                    </li>
                    {filteredAgents.map((agent, index) => (
                      <li key={agent.id}>
                        <div
                          className="dropdown-item px-3 py-2 bg-input-gray-hover fs-13px d-flex gap-1 align-items-center"
                          onClick={() => handleAgentSelection(agent.id)}
                          style={{ cursor: 'pointer' }}
                        >
                          <Checkbox
                            id={`checkbox__agent__${index + 1}`}
                            checked={selectedAgents.includes(agent.id)}
                            onChange={() => handleAgentSelection(agent.id)}
                          />
                          <span>{agent.name}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div
                className={`all__group__selectbox ${activeSwitcher === 'agents' ? 'd-none' : ''}`}
              >
                <div className="dropdown agent__group__dropdown__wrap">
                  <div
                    className="form-control bg-white d-flex align-items-center justify-content-between agent__group__dropdown"
                    type="button"
                    id="dropdownMenuButton1"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                    aria-expanded="false"
                  >
                    <span className="fs-13px">All Groups</span>
                    <span>
                      <img src="/dashboard/dropdown__arrow.svg" alt="" />
                    </span>
                  </div>
                  <ul
                    className="dropdown-menu dropdown-menu-end shadow-4 border-0"
                    aria-labelledby="dropdownMenuButton1"
                  >
                    <li className="px-3 mb-1">
                      <SearchWithBorder
                        placeholderText="Search groups"
                        searchTerm={groupsSearchTerm}
                        onChange={(e) => {
                          setGroupsSearchTerm(e.target.value);
                        }}
                        clearBtn={(e) => setGroupsSearchTerm(e)}
                      />
                    </li>
                    {filteredGroups.map((group, index) => (
                      <li key={group.id}>
                        <div
                          className="dropdown-item px-3 py-2 bg-input-gray-hover fs-13px d-flex gap-1 align-items-center"
                          onClick={() => handleGroupSelection(group.id)}
                          style={{ cursor: 'pointer' }}
                        >
                          <Checkbox
                            id={`checkbox__group__${index + 1}`}
                            checked={selectedGroups.includes(group.id)}
                            onChange={() => handleGroupSelection(group.id)}
                          />
                          <span>{group.name}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`agents__tab mt-4 ${activeMainTab === 'group' ? 'd-none' : ''}`}>
        <AgentsTab globalFilter={globalFilter} />
      </div>
      <div className={`group__tab mt-4 ${activeMainTab === 'agent' ? 'd-none' : ''}`}>
        <GroupTab globalFilter={globalFilter} />
      </div>
    </div>
  );
}

export default AgentGroupActivitySection;
