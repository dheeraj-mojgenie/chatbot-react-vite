/* eslint-disable function-paren-newline */
import React, { useEffect, useState } from 'react';
import AgentTabTableItem from './AgentTabTableItem';
import Pagination from '../pagination/Pagination';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function AgentsTab({ globalFilter }) {
  const [activeFilter, setActiveFilter] = useState('total');
  const [page, setPage] = useState(1);
  const [filteredAgents, setFilteredAgents] = useState({
    total: [],
    available: [],
    busy: [],
    offline: [],
  });

  const [allAgentsData, setAllAgentsData] = useState({ data: [], meta: {}, isLoading: false });

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    let baseAgents = allAgentsData.data;

    // Apply globalFilter.selectedAgents if any agents are selected
    if (globalFilter?.selectedAgents && globalFilter.selectedAgents.length > 0) {
      baseAgents = allAgentsData.data.filter((agent) =>
        globalFilter.selectedAgents.includes(agent.id)
      );
    }

    // Group agents by status
    const groupedAgents = {
      total: baseAgents,
      available: baseAgents.filter((agent) => agent.status === 'Available'),
      busy: baseAgents.filter((agent) => agent.status === 'Busy'),
      offline: baseAgents.filter((agent) => agent.status === 'Offline'),
    };

    setFilteredAgents(groupedAgents);
  }, [globalFilter?.selectedAgents, page, activeFilter]);

  const handleFilterClick = (filterType) => {
    setActiveFilter(filterType);
  };

  return (
    <div>
      <div className="mb-1">
        <div className="agent__tab__filter__outer">
          <ul className="agent__tab__filter d-flex align-items-center rounded">
            <li
              className={`px-4 py-2 d-flex align-items-center cursor-pointer justify-content-center fw-500 ${
                activeFilter === 'total' ? 'active' : ''
              }`}
              onClick={() => handleFilterClick('total')}
            >
              Total Agent ({filteredAgents.total.length})
            </li>
            <li
              className={`px-4 py-2 d-flex align-items-center cursor-pointer justify-content-center fw-500 ${
                activeFilter === 'busy' ? 'active' : ''
              }`}
              onClick={() => handleFilterClick('busy')}
            >
              <span className="tag__dots me-2 bg-maximum-red" />
              Busy ({filteredAgents.busy.length})
            </li>
            <li
              className={`px-4 py-2 d-flex align-items-center cursor-pointer justify-content-center fw-500 ${
                activeFilter === 'available' ? 'active' : ''
              }`}
              onClick={() => handleFilterClick('available')}
            >
              <span className="tag__dots me-2 bg-dark-green-dark" />
              Available ({filteredAgents.available.length})
            </li>
            <li
              className={`px-4 py-2 d-flex align-items-center cursor-pointer justify-content-center fw-500 ${
                activeFilter === 'offline' ? 'active' : ''
              }`}
              onClick={() => handleFilterClick('offline')}
            >
              <span className="tag__dots me-2 bg-secondary-color" />
              Offline ({filteredAgents.offline.length})
            </li>
          </ul>
        </div>
      </div>
      <div className="agent__group__activity__table">
        <table width="100%">
          <thead>
            <tr>
              <th className="px-3 py-3" style={{ width: '25%', borderBottom: '1px solid #C3CEE9' }}>
                Agent
              </th>
              <th className="px-3 py-3" style={{ width: '25%', borderBottom: '1px solid #C3CEE9' }}>
                Status
              </th>
              <th className="px-3 py-3" style={{ width: '25%', borderBottom: '1px solid #C3CEE9' }}>
                Time Spent
              </th>
              <th className="px-3 py-3" style={{ width: '25%', borderBottom: '1px solid #C3CEE9' }}>
                Last Device On
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAgents[activeFilter]?.map((agent) => (
              <AgentTabTableItem
                key={agent.id}
                agent={agent.name}
                status={agent.status}
                time={agent.time}
                lastOn={agent.lastOn}
                color={agent.color}
                liveTime={agent.liveTime}
              />
            ))}
          </tbody>
        </table>
        {allAgentsData.isLoading && <SpinningLoader />}
        {!allAgentsData.isLoading && !filteredAgents[activeFilter].length && (
          <NoMatchingRecords title="NO DATA" />
        )}
      </div>
      <div>
        {filteredAgents[activeFilter].length > 0 && (
          <Pagination
            handlePagination={handlePaginationFunction}
            currentPage={page}
            totalPages={allAgentsData.meta.totalPages}
            count={allAgentsData.meta.count}
          />
        )}
      </div>
    </div>
  );
}

export default AgentsTab;
