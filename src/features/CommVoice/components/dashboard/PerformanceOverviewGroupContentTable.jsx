/* eslint-disable function-paren-newline */
import React, { useEffect, useState } from 'react';
import Pagination from '../pagination/Pagination';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import '../../../../styles/scss/components/dashboard/performance-overview-group-content-table.scss';

function PerformanceOverviewGroupContentTable({ globalFilter, refresh }) {
  const [page, setPage] = useState(1);
  const [filteredGroups, setFilteredGroups] = useState([]);
  const [allGroupsData, setAllGroupsData] = useState({ data: [], meta: {}, isLoading: false });

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    let baseGroups = allGroupsData.data;
    if (globalFilter?.selectedGroups && globalFilter.selectedGroups.length > 0) {
      baseGroups = allGroupsData.data.filter((group) =>
        globalFilter.selectedGroups.includes(group.id)
      );
    }

    setFilteredGroups(baseGroups);
    setAllGroupsData({
      data: baseGroups,
      meta: {
        totalPages: Math.ceil(baseGroups.length / 10),
        count: baseGroups.length,
      },
      isLoading: false,
    });
  }, [globalFilter?.selectedGroups, page, refresh]);

  return (
    <div>
      <div className="performance__overview__group__content__table__outer">
        <table className="performance__overview__group__content__table" width="100%">
          <thead>
            <tr>
              <td className="p-4 fw-500 fs-13px" style={{ width: '170px' }}>
                Group Name
              </td>
              <td className="p-4 fw-500 fs-13px">Total Calls</td>
              <td className="p-4 fw-500 fs-13px">Missed</td>
              <td className="p-4 fw-500 fs-13px">Answered</td>
              <td className="p-4 fw-500 fs-13px">Abandoned in Queue</td>
              <td className="p-4 fw-500 fs-13px">Avg. Talk Time</td>
              <td className="p-4 fw-500 fs-13px">Avg. Queue Time</td>
              <td className="p-4 fw-500 fs-13px">Longest Queue Time</td>
              <td className="p-4 fw-500 fs-13px">Avg. Abandon Time</td>
              <td className="p-4 fw-500 fs-13px">Avg. Speed of Answer</td>
            </tr>
          </thead>
          <tbody>
            {filteredGroups.map((group) => (
              <tr key={group.id}>
                <td className="p-4 fs-13px" style={{ width: '170px' }}>
                  {group.name}
                </td>
                <td className="p-4 fs-13px">{group.totalCalls}</td>
                <td className="p-4 fs-13px">{group.missed}</td>
                <td className="p-4 fs-13px">{group.answered}</td>
                <td className="p-4 fs-13px">{group.abandonedInQueue}</td>
                <td className="p-4 fs-13px">{group.avgTalkTime}</td>
                <td className="p-4 fs-13px">{group.avgQueueTime}</td>
                <td className="p-4 fs-13px">{group.longestQueueTime}</td>
                <td className="p-4 fs-13px">{group.avgAbandonTime}</td>
                <td className="p-4 fs-13px">{group.avgSpeedOfAnswer}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {allGroupsData.isLoading && <SpinningLoader />}
        {!allGroupsData.isLoading && !filteredGroups.length && (
          <NoMatchingRecords title="NO DATA" />
        )}
      </div>
      <div>
        {filteredGroups.length > 0 && (
          <Pagination
            handlePagination={handlePaginationFunction}
            currentPage={page}
            totalPages={allGroupsData.meta.totalPages}
            count={allGroupsData.meta.count}
          />
        )}
      </div>
    </div>
  );
}

export default PerformanceOverviewGroupContentTable;
