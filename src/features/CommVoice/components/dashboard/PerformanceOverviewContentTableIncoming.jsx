/* eslint-disable function-paren-newline */
import React, { useEffect, useState } from 'react';
import Pagination from '../pagination/Pagination';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import '../../../../styles/scss/components/dashboard/performance-overview-agent-content-table.scss';

function PerformanceOverviewContentTableIncoming({ globalFilter, refresh }) {
  const [page, setPage] = useState(1);
  const [filteredAgents, setFilteredAgents] = useState([]);
  const [allAgentsData, setAllAgentsData] = useState({ data: [], meta: {}, isLoading: false });

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    let baseAgents = allAgentsData.data;
    if (globalFilter?.selectedAgents && globalFilter.selectedAgents.length > 0) {
      baseAgents = allAgentsData.data.filter((agent) =>
        globalFilter.selectedAgents.includes(agent.id)
      );
    }

    setFilteredAgents(baseAgents);
    setAllAgentsData({
      data: baseAgents,
      meta: {
        totalPages: Math.ceil(baseAgents.length / 10),
        count: baseAgents.length,
      },
      isLoading: false,
    });
  }, [globalFilter?.selectedAgents, page, refresh]);

  return (
    <div>
      <div className="Performance__Overview__Agent__Content__Table__outer">
        <table className="Performance__Overview__Agent__Content__Table">
          <thead>
            <tr>
              <td className="fs-13px fw-500 p-4" style={{ width: '170px' }}>
                Name
              </td>
              <td className="fs-13px fw-500 p-4">Call Direction</td>
              <td className="fs-13px fw-500 p-4">Total Calls</td>
              <td className="fs-13px fw-500 p-4">Total Device On Time</td>
              <td className="fs-13px fw-500 p-4">Idle Time</td>
              <td className="fs-13px fw-500 p-4">Completed Calls</td>
              <td className="fs-13px fw-500 p-4">Average Talk Time</td>
              <td className="fs-13px fw-500 p-4">Total Talk Time</td>
            </tr>
          </thead>
          <tbody>
            {filteredAgents.map((agent) => (
              <tr key={agent.id}>
                <td className="fs-13px p-4" style={{ width: '170px' }}>
                  {agent.name}
                </td>
                <td className={`fs-13px p-4 ${agent.callDirection.toLowerCase()}`}>
                  {agent.callDirection}
                </td>
                <td className="fs-13px p-4">{agent.totalCalls}</td>
                <td className="fs-13px p-4">{agent.totalDeviceOnTime}</td>
                <td className="fs-13px p-4">{agent.idleTime}</td>
                <td className="fs-13px p-4">{agent.completedCalls}</td>
                <td className="fs-13px p-4">{agent.averageTalkTime}</td>
                <td className="fs-13px p-4">{agent.totalTalkTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {allAgentsData.isLoading && <SpinningLoader />}
        {!allAgentsData.isLoading && !filteredAgents.length && (
          <NoMatchingRecords title="NO DATA" />
        )}
      </div>
      <div>
        {filteredAgents.length > 0 && (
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

export default PerformanceOverviewContentTableIncoming;
