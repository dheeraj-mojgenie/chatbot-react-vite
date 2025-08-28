/* eslint-disable function-paren-newline */
import React, { useEffect, useState } from 'react';
import Pagination from '../pagination/Pagination';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import '../../../../styles/scss/components/dashboard/group-tab.scss';

function GroupTab({ globalFilter }) {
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
  }, [globalFilter?.selectedGroups, page]);
  return (
    <div className="group__tab">
      <div className="group__header">
        <ul className="d-flex align-items-center justify-content-center group__header__tab">
          <li className="d-flex align-items-center justify-content-center gap-3 ps-4 p-3 rounded-1 cursor-pointer" />
          <li className="d-flex align-items-center justify-content-center gap-3 ps-4 p-3 rounded-1 cursor-pointer">
            <span className="incomming__loader-live" />
            <span>Incoming On Call Flow</span>
          </li>
          <li className="d-flex align-items-center justify-content-center gap-3 ps-4 p-3 rounded-1 cursor-pointer">
            <span className="agent__activity__loader-live" />
            <span>Agent Activity</span>
          </li>
        </ul>
      </div>
      <div className="agent__group__activity__table">
        <table width="100%">
          <thead>
            <tr>
              <th className="p-3" style={{ width: '150px', borderBottom: '1px solid #C3CEE9' }}>
                Group Name
              </th>
              <th className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                Queued
              </th>
              <th className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                In Progress
              </th>
              <th className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                Total
              </th>
              <th className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                Busy
              </th>
              <th className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                Available
              </th>
              <th className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                Offline
              </th>
              <th className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredGroups.map((group) => (
              <tr key={group.id}>
                <td className="p-3" style={{ width: '150px', borderBottom: '1px solid #C3CEE9' }}>
                  {group.name}
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  {group.queued}
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  {group.inProgress}
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  {group.total}
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  {group.busy}
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  {group.available}
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  {group.offline}
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  {group.totalAgents}
                </td>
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

export default GroupTab;
