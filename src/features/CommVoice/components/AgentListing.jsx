/* eslint-disable function-paren-newline */
/* eslint-disable no-confusing-arrow */
/* eslint-disable indent */
import React, { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import ExcelJS from 'exceljs';
import { Link } from 'react-router-dom';
import {
  ActivateOrDeactivateAgent,
  ListActiveAgents,
  UpdateAgent,
} from '../../../common/api-collection/AgentManagemant';
import { ListRoles } from '../../../common/api-collection/TenantAdmin/Roles';
import { GetDepartment } from '../../../common/api-collection/Department';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import AgentBadge from './AgentBadge';
import AgentUserListing from './AgentUserListing';
import NoContactsFound from './NoContactsFound';
import Pagination from './pagination/Pagination';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';

function AgentListing({
  onActionSelect,
  reload,
  selectedDepartmentId,
  agentCount,
  departments,
  isMobileMode,
  setToastAction,
}) {
  const [roles, setRoles] = useState();
  const [agents, setAgents] = useState();
  const [agents2, setAgents2] = useState();
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [tempRoleFilter, setTempRoleFilter] = useState('');
  const [tempStatusFilter, setTempStatusFilter] = useState('');
  const [selectedDepartmentName, setDepartmentName] = useState('All agents');
  const [selectedIds, setSelectedIds] = useState([]);
  const [allSelected, setAllSelected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(false);

  const agentCountRef = useRef(agentCount);
  agentCountRef.current = agentCount;

  const isLoadingRef = useRef(false);
  const handlePaginationFunction = useCallback((data) => {
    setPage(data);
  }, []);

  const listAgents = useCallback(() => {
    if (isLoadingRef.current) {
      return;
    }

    isLoadingRef.current = true;
    setIsLoading(true);

    const departmentFilter = selectedDepartmentId || '';
    const roleFilterValue = roleFilter || '';
    const statusFilterValue = statusFilter !== '' ? statusFilter : '';

    ListActiveAgents(query, page, departmentFilter, roleFilterValue, statusFilterValue)
      .then((res) => {
        setAgents(res?.data || []);
        setAgents2(res);
        agentCountRef.current(res?.data?.length || 0);
      })
      .catch((error) => {
        setAgents([]);
        setAgents2(null);
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message || 'Error fetching agents',
        });
      })
      .finally(() => {
        setIsLoading(false);
        isLoadingRef.current = false;
      });
  }, [query, page, selectedDepartmentId, roleFilter, statusFilter, refresh]);

  const activateOrDeactivateAgent = useCallback(
    (action, id) => {
      const data = {
        type: 'users',
        id: parseInt(id, 10),
      };
      ActivateOrDeactivateAgent(id, action, data)
        .then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'Agent Updated',
          });
          setRefresh(!refresh);
        })
        .catch((error) => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Error while updating Agent!',
          });
        })
        .finally(() => {});
    },
    [listAgents]
  );

  const listRoles = useCallback(() => {
    ListRoles().then((response) => {
      setRoles(response?.data);
    });
  }, []);

  const selectAllAgents = useCallback((e) => {
    setAllSelected(e.target.checked);
  }, []);

  const updateAgentDepartment = useCallback(
    (ids, agentId) => {
      const data = {
        type: 'users',
        id: parseInt(agentId, 10),
        relationships: {
          departments: {
            data: ids?.map((id) => ({ type: 'departments', id: parseInt(id, 10) })),
          },
        },
      };
      UpdateAgent(data, parseInt(agentId, 10))
        .then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'Agent Updated',
          });
          setRefresh(!refresh);
        })
        .catch((error) => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Error while updating Agent!',
          });
        })
        .finally(() => {});
    },
    [listAgents]
  );

  const memoizedDepartments = useMemo(() => departments, [departments]);

  function downloadExcelFile(workbook, filename) {
    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  function exportToExcel(data, ids) {
    const selectedAgents = data?.data.filter((agent) => ids.includes(agent.id));

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Agents');

    sheet.columns = [
      { header: 'Name', key: 'name', width: 20 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Phone', key: 'phone', width: 20 },
      { header: 'Role', key: 'role', width: 20 },
      { header: 'Department', key: 'department', width: 20 },
    ];

    selectedAgents.forEach((agent) => {
      const agentName = agent.attributes.display_name;
      const agentEmail = agent.attributes.email;
      const agentPhone = agent.attributes.phone;
      const agentRole = agent.relationships.roles.data.length > 0 ? 'Role Present' : 'No Role';

      // Retrieve the department name from includes
      let departmentName = '';
      if (agent.relationships.departments && agent.relationships.departments.data.length > 0) {
        const departmentId = agent.relationships.departments.data[0].id;
        const department = data.included.find(
          (item) => item.type === 'departments' && item.id === departmentId
        );
        if (department) {
          departmentName = department.attributes.name;
        }
      }

      sheet.addRow({
        name: agentName,
        email: agentEmail,
        phone: agentPhone,
        role: agentRole,
        department: departmentName,
      });
    });

    downloadExcelFile(workbook, 'selected_agents.xlsx');
  }

  useEffect(() => {
    if (selectedDepartmentId) {
      GetDepartment(selectedDepartmentId)
        .then((res) => {
          setDepartmentName(res.data.attributes.name);
        })
        .catch(() => {
          setDepartmentName('All agents');
        });
    } else {
      setDepartmentName('All agents');
    }
  }, [selectedDepartmentId]);

  useEffect(() => {
    listAgents();
  }, [listAgents]);

  useEffect(() => {
    listRoles();
  }, []);

  useEffect(() => {
    if (allSelected) {
      setSelectedIds(agents?.map((user) => user.id));
    } else {
      setSelectedIds([]);
    }
  }, [allSelected, agents]);

  const MobileMode = window?.innerWidth <= 991 ? isMobileMode : false;

  return (
    <div id="chat-expand" className={`col-lg-9 ${MobileMode ? 'd-none' : ''}`}>
      <div className="panel-center bg-white rounded-bottom">
        <div className="p-23px pt-0px user-list-department scroll-custom">
          <div className="response-search">
            <div className="d-flex align-items-center">
              <div className="pe-3">
                <p className="text-primary fw-medium fs-14px mb-0">{selectedDepartmentName}</p>
              </div>
              <div>
                <p className="text-primary fs-12px mb-0 ms-4 ms-lg-0">
                  <span className="fw-medium">{agents2?.meta?.pagination?.total}</span> Agents
                  available
                </p>
              </div>
            </div>
            <div className="row align-items-center mt-3 mb-3 justify-content-between">
              <div className="col-lg-3 col-sm-12 mb-3 mb-lg-0">
                <div>
                  <SearchWithBorder
                    placeholderText="Search by name,number"
                    onChange={(e) => {
                      setQuery(e.target.value);
                    }}
                    clearBtn={() => {
                      setQuery('');
                    }}
                    searchTerm={query}
                  />
                </div>
              </div>

              <div className="col-lg-2 col-sm-4 col-5 mt-2 mt-lg-0 ms-1 ms-sm-0">
                <div id="roleSelection" className="filter-wrap">
                  <a
                    href="#/"
                    className="filter-btn p-10px fw-medium rounded-3 border role-selection"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Filter
                    <img className="ps-3" src="/assets/black-filter.svg" alt="" />
                  </a>

                  <ul className="dropdown-menu p-4">
                    <div className="d-flex flex-column">
                      <p className="mb-0 d-flex">Role</p>
                      <select
                        className="form-select select w-auto form-select-custom role bg-transparent text-black"
                        aria-label="Default select example"
                        value={tempRoleFilter}
                        onChange={(e) => {
                          if (e.target.value === 'all') {
                            setTempRoleFilter('');
                          } else {
                            setTempRoleFilter(e.target.value);
                          }
                        }}
                      >
                        <option value="">All roles</option>
                        {roles?.map((role) => (
                          <option key={role.id} value={role.id}>
                            {role?.attributes?.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="d-flex flex-column mt-3 filter-title">
                      <p className="mb-0 d-flex">Status:</p>
                      <select
                        className="form-select select w-auto form-select-custom role bg-transparent text-black"
                        aria-label="Default select example"
                        value={(() => {
                          if (tempStatusFilter === '') return '';
                          return tempStatusFilter ? '1' : '2';
                        })()}
                        onChange={(e) => {
                          switch (e.target.value) {
                            case '1':
                              setTempStatusFilter(true);
                              break;
                            case '2':
                              setTempStatusFilter(false);
                              break;
                            default:
                              setTempStatusFilter('');
                              break;
                          }
                        }}
                      >
                        <option value="">Both</option>
                        <option value="1">Active</option>
                        <option value="2">Inactive</option>
                      </select>

                      <div className="setting-buttons d-flex align-items-end mt-4">
                        <button
                          id="applyBtn"
                          type="button"
                          className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                          onClick={() => {
                            setRoleFilter(tempRoleFilter);
                            setStatusFilter(tempStatusFilter);
                            setPage(1);
                          }}
                        >
                          Apply
                        </button>
                        <a
                          href="#/"
                          role="button"
                          id="roleCancel"
                          className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                          onClick={(e) => {
                            e.preventDefault();
                            setRoleFilter('');
                            setStatusFilter('');
                            setTempRoleFilter('');
                            setTempStatusFilter('');
                            setPage(1);
                          }}
                        >
                          Clear
                        </a>
                      </div>
                    </div>
                  </ul>
                </div>
                <div id="selectedRole" className="d-none">
                  <a
                    href="#/"
                    className="p-10px rounded text-blue-active border border-blue-active position-relative"
                  >
                    <span className="position-absolute top-0 start-100 translate-middle p-5px bg-blue-active border border-light rounded-circle">
                      <span className="visually-hidden">New alerts</span>
                    </span>
                    <span className="filter-text">Filter</span>
                    <img
                      id="clearFilter"
                      className="ps-0 ps-md-4"
                      src="/assets/close-blue.svg"
                      alt=""
                    />
                  </a>
                </div>
              </div>

              <div className="col-lg-5 col-sm-4 col-7 ">
                <div className="check-box mt-3 mt-lg-0 mt-sm-0">
                  <input type="checkbox" id="selectAll" onChange={(e) => selectAllAgents(e)} />
                  <label className="text-primary select-deselect mb-0" htmlFor="selectAll">
                    Select/deselect all
                  </label>
                </div>
              </div>

              <div className="col-lg-2 col-sm-4 col-5 plus-btns">
                <div className="d-flex align-items-center gap-2 float-start float-sm-end mt-3 mt-sm-0">
                  <Link to="/comm-telephony/add-agent/">
                    <span
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-title="Add an agent"
                      className="bg-black d-flex align-items-center justify-content-center text-white h-5 w-5 rounded"
                    >
                      <img src="/assets/add-white-icon.svg" alt="# " />
                    </span>
                  </Link>
                  <div className="dropdown">
                    <button
                      type="button"
                      className="btn p-0 border-0 bg-transparent"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <span
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        data-bs-title="Actions"
                        className="bg-black d-flex align-items-center justify-content-center text-white h-5 w-5 rounded"
                      >
                        <img src="/assets/dot-menu-white.svg" alt="# " />
                      </span>
                    </button>
                    <ul className="dropdown-menu dropdown-menu dropdown-menu-start dropdown-menu-lg-end dropdown-menu-group p-3">
                      {(() => {
                        if (selectedIds?.length !== 0) {
                          return (
                            <li className="dropdown-item-hide">
                              <a
                                href="#/"
                                className="dropdown-item py-3 px-4"
                                onClick={(e) => {
                                  e.preventDefault();
                                  exportToExcel(agents2, selectedIds);
                                }}
                              >
                                <img className="me-2" src="/assets/csv-file.svg" alt="" />
                                Export to CSV
                              </a>
                            </li>
                          );
                        }
                        return null;
                      })()}

                      <li id="deleteAgentList" className="opacity-50 enable-delete">
                        <a
                          href="#/"
                          className="dropdown-item py-3 px-4 "
                          onClick={(e) => {
                            e.preventDefault();
                          }}
                        >
                          <img className="me-2" src="/assets/sms-send.svg" alt="" />
                          Send SMS
                          <span className="ps-4 text-secondary fs-10px">(Max: 10 contacts)</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="d-none d-lg-block">
            <div>
              <table className="row table agent-table mb-1 table-row">
                <tbody className="table-body">
                  {agents &&
                    agents?.map((agent, index) => (
                      <AgentUserListing
                        reload={reload}
                        key={agent.id}
                        id={agent.id}
                        isActive={agent.attributes.is_active}
                        selectedDepartments={agent.relationships.departments.data?.map(
                          (data) => data.id
                        )}
                        onDepartmentUpdate={(updatedIds) => {
                          updateAgentDepartment(updatedIds, agent.id);
                        }}
                        activateOrDeactivateAgent={(activate, id) => {
                          if (activate === 'activate') {
                            activateOrDeactivateAgent(activate, id);
                            setAgents((prevAgents) =>
                              prevAgents.map((agentt, indexx) =>
                                indexx === index
                                  ? {
                                      ...agentt,
                                      attributes: {
                                        ...agentt.attributes,
                                        is_active: true,
                                      },
                                    }
                                  : agentt
                              )
                            );
                          } else {
                            activateOrDeactivateAgent(activate, id);

                            setAgents((prevAgents) =>
                              prevAgents.map((agentt, indexx) =>
                                indexx === index
                                  ? {
                                      ...agentt,
                                      attributes: {
                                        ...agentt.attributes,
                                        is_active: false,
                                      },
                                    }
                                  : agentt
                              )
                            );
                          }
                        }}
                        allSelected={allSelected}
                        image={agent?.attributes?.profile_photo_url || '/assets/men.svg'}
                        name={agent?.attributes.first_name}
                        ext={agent?.attributes.extension}
                        email={agent?.attributes.email}
                        mob={agent?.attributes.phone}
                        is_active={agent?.attributes.is_active}
                        onActionSelect={onActionSelect}
                        onSelect={(id, selected) => {
                          setSelectedIds((prevIds) => {
                            if (selected) {
                              return [...prevIds, id];
                            }
                            return prevIds.filter((selectedId) => selectedId !== id);
                          });
                        }}
                        organisationAdmin={agent?.attributes?.is_organization_admin}
                        isAllSelected={selectedIds?.includes(agent.id)}
                        departments={memoizedDepartments}
                      >
                        {agent?.attributes?.is_organization_admin && (
                          <AgentBadge
                            bgColor="sandwisp"
                            color="red-fox"
                            title="Organization admin"
                            size="13px"
                          />
                        )}

                        {agent?.relationships?.roles?.data[0] && (
                          <AgentBadge
                            bgColor="moonraker"
                            color="cerulean-blue"
                            title={
                              agents2.included?.find(
                                (include) =>
                                  include?.type === 'roles' &&
                                  include?.id === agent?.relationships?.roles?.data[0]?.id
                              )?.attributes?.name
                            }
                            size="12px"
                            medium="normal"
                          />
                        )}
                      </AgentUserListing>
                    ))}
                </tbody>
              </table>
              {isLoading && (
                <div
                  style={{
                    width: '100%',
                    height: 'max-content',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingTop: '30px',
                    paddingBottom: '20px',
                  }}
                >
                  <SpinningLoader />
                </div>
              )}
              {!isLoading && (!agents || agents?.length === 0) && (
                <div
                  style={{
                    width: '100%',
                    height: 'max-content',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingTop: '30px',
                    paddingBottom: '20px',
                  }}
                >
                  <NoContactsFound />
                </div>
              )}
            </div>
          </div>
          {/* <!-- web view end --> */}

          {/* <!-- mobile view starts --> */}
          <div className="d-block d-lg-none">
            {isLoading && (
              <div
                style={{
                  width: '100%',
                  height: 'max-content',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingTop: '30px',
                  paddingBottom: '20px',
                }}
              >
                <SpinningLoader />
              </div>
            )}
            {!isLoading && (!agents || agents?.length === 0) && (
              <div
                style={{
                  width: '100%',
                  height: 'max-content',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingTop: '30px',
                  paddingBottom: '20px',
                }}
              >
                <NoContactsFound />
              </div>
            )}
            {!isLoading && agents && agents?.length > 0 && (
              <div>
                {agents?.map((agent) => (
                  <div
                    key={agent.id}
                    className="agent-table-row bg-white shadow-deep rounded mb-3 p-3"
                  >
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div>
                        <div className="d-flex align-items-center gap-3">
                          <div
                            role="button"
                            className="user-profile-icon bg-gray-blue d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded-circle fw-semibold"
                            onClick={() => {
                              const isSelected = selectedIds.includes(agent.id);
                              setSelectedIds((prevIds) => {
                                if (isSelected) {
                                  return prevIds.filter((selectedId) => selectedId !== agent.id);
                                }
                                return [...prevIds, agent.id];
                              });
                            }}
                          >
                            {selectedIds.includes(agent.id) ? (
                              <img src="/assets/selected-img.svg" alt="" />
                            ) : (
                              <img
                                src={agent?.attributes?.profile_photo_url || '/assets/men.svg'}
                                width={34}
                                height={34}
                                alt=""
                              />
                            )}
                          </div>
                          <div className="d-flex flex-column justify-content-start">
                            <Link
                              to="/comm-telephony/agent-profile"
                              className="text-primary fw-medium"
                            >
                              {agent?.attributes?.first_name} {agent?.attributes?.last_name}
                            </Link>
                            <div className="text-secondary">
                              Ext. {agent?.attributes?.extension}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        {agent?.attributes?.is_organization_admin && (
                          <span>
                            <p className="bg-sandwisp rounded text-red-fox fs-12px fw-normal my-0 px-2 py-1 d-inline-flex">
                              Organization admin
                            </p>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div>
                        <div className="d-flex flex-column">
                          <div>
                            <a
                              className="text-blue-active fw-normal"
                              href={`mailto:${agent?.attributes?.email}`}
                            >
                              {agent?.attributes?.email}
                            </a>
                          </div>
                          <div>
                            <span className="text-secondary">{agent?.attributes?.phone}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <button
                          type="button"
                          className={`btn btn-sm ${
                            agent?.attributes?.is_active ? 'btn-success' : 'btn-secondary'
                          }`}
                          onClick={() => {
                            const activate = agent?.attributes?.is_active
                              ? 'deactivate'
                              : 'activate';
                            activateOrDeactivateAgent(activate, agent.id);
                          }}
                          disabled={agent?.attributes?.is_organization_admin}
                        >
                          {agent?.attributes?.is_active ? 'Active' : 'Inactive'}
                        </button>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex gap-2">
                        {agent?.attributes?.is_organization_admin && (
                          <AgentBadge
                            bgColor="sandwisp"
                            color="red-fox"
                            title="Organization admin"
                            size="13px"
                          />
                        )}
                        {agent?.relationships?.roles?.data[0] && (
                          <AgentBadge
                            bgColor="moonraker"
                            color="cerulean-blue"
                            title={
                              agents2.included?.find(
                                (include) =>
                                  include?.type === 'roles' &&
                                  include?.id === agent?.relationships?.roles?.data[0]?.id
                              )?.attributes?.name
                            }
                            size="12px"
                            medium="normal"
                          />
                        )}
                      </div>
                      <div>
                        <Link
                          to={`/comm-telephony/edit-an-agent/${agent?.id}`}
                          className="text-secondary"
                        >
                          Edit
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {!isLoading && !agents?.isLoading && agents?.length > 0 && (
          <Pagination
            handlePagination={handlePaginationFunction}
            count={agents2?.meta?.pagination.count}
            currentPage={agents2?.meta?.pagination.current_page}
            perPage={agents2?.meta?.pagination.per_page}
            total={agents2?.meta?.pagination.total}
            totalPages={agents2?.meta?.pagination.total_pages}
          />
        )}
      </div>
    </div>
  );
}

export default AgentListing;
