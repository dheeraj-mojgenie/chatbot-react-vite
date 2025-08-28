/* eslint-disable array-callback-return */
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import Permission from './Permission';
import Layout from '../../../../common/layout';
import {
  GetRole,
  ListPermissions,
  UpdateRole,
} from '../../../../common/api-collection/RolesAndPermissions';

function Agent() {
  const [permissions, setPermissions] = useState();
  const [rawPermissions, setRawPermissions] = useState();

  const [role, setRole] = useState();
  const [query, setQuery] = useState('');
  const [filteredPermissions, setFilteredPermissions] = useState();
  const [selectAll, setSelectAll] = useState({
    state: 'default',
    id: '',
  });

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const roleId = queryParams.get('role');
  const title = queryParams.get('title');
  const description = queryParams.get('description');

  function rearrangeBySubgroup(data) {
    const result = {};

    data.forEach((item) => {
      const { subgroup } = item.attributes;

      if (!result[subgroup]) {
        result[subgroup] = [];
      }

      result[subgroup].push(item);
    });

    return result;
  }

  function convertIdsToInteger(obj) {
    return JSON.parse(JSON.stringify(obj), (key, value) => {
      if (/^(id|account_id|module_id)$/.test(key)) {
        return parseInt(value, 10);
      }
      return value;
    });
  }

  const listPermissions = () => {
    ListPermissions().then((res) => {
      setRawPermissions(res.data);
      setPermissions(rearrangeBySubgroup(res.data));
    });
  };

  function filterPermissionsBySubgroup() {
    const filteredPermison = {};

    Object.keys(permissions || '').forEach((subgroup) => {
      const permissionsArray = permissions[subgroup];
      const filteredArray = permissionsArray.filter(() => {
        const subgroupLowerCase = subgroup.toLowerCase();
        const searchQueryLowerCase = query.toLowerCase();
        return subgroupLowerCase.includes(searchQueryLowerCase);
      });

      if (filteredArray.length > 0) {
        filteredPermison[subgroup] = filteredArray;
      }
    });

    return filteredPermison;
  }

  useEffect(() => {
    setFilteredPermissions(filterPermissionsBySubgroup());
  }, [query, permissions]);

  const getRole = () => {
    GetRole(roleId).then((res) => {
      setRole(convertIdsToInteger(res.data));
    });
  };

  const updateRole = (data) => {
    UpdateRole(data, roleId)
      .then(() => {
        // Role updated successfully
      })
      .catch((error) => {
        console.error('Error updating role:', error);
        // Handle 403 or other errors gracefully
      });
  };

  useEffect(() => {
    listPermissions();
    getRole();
  }, []);
  return (
    <Layout
      title="comm chat"
      headerTitle="Settings"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/sidenav/comm-voice-logo.svg"
      active="/app/comm-telephony"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-19px mt-66px ms-md-0 ms-lg-65px pb-lg-0">
            <div className="product-admin shadow-1 rounded pt-20px pb-20px ps-20px pe-20px position-relative">
              <Link
                to="/comm-telephony/roles-and-permissions/"
                className="agent-back-btn p-2 rounded position-absolute text-center"
              >
                <img src="/assets/leftback.svg" alt="" />
              </Link>
              <div className="equal-pad">
                <div className="d-flex justify-content-between align-items-start flex-wrap admin-top-roles">
                  <div className="d-flex gap-3 align-items-center flex-wrap flex-sm-nowrap align-items-sm-start">
                    <div className="p-3 bg-white rounded">
                      <img src="/assets/ChalkboardTeacherBlue.svg" alt="" />
                    </div>
                    <div>
                      <h5>{title || '_'}</h5>
                      <p className="mb-0 text-secondary d-none d-lg-block d-sm-block">
                        {description || '_'}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="mb-0 read-word">
                      Read:{' '}
                      <b>
                        {rawPermissions?.reduce((count, permission) => {
                          if (permission.attributes.is_for_read) {
                            return count + 1;
                          }
                          return count;
                        }, 0)}
                      </b>{' '}
                      | Write:{' '}
                      <b>
                        {rawPermissions?.reduce((count, permission) => {
                          if (permission.attributes.is_for_write) {
                            return count + 1;
                          }
                          return count;
                        }, 0)}
                      </b>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="gap-3 p-16px p-md-19px ms-md-0 ms-lg-65px h-fit h-fit-role">
            <div className="bg-white shadow-1 rounded pt-28px pb-20px ps-23px pe-25px scrollbox-content h-100">
              <div className="equal-pad scroll-wrap-role scroll-custom pb-3">
                <h5 className="mt-3">Permissions</h5>
                <div className="d-flex justify-content-between align-items-center mt-3 mb-4">
                  <div className="col-lg-4 col-sm-12">
                    <SearchWithBorder
                      searchTerm={query}
                      onChange={(q) => {
                        setQuery(q.target.value);
                      }}
                      clearBtn={() => {
                        setQuery('');
                      }}
                      placeholderText="Search Permissions"
                    />
                  </div>
                </div>

                {/* <!-- permissions starts --> */}
                <div className="row">
                  <div className="col-lg-5">
                    <p>Permissions</p>
                  </div>
                  <div className="col-lg-7">
                    <p>Read/write</p>
                  </div>
                </div>

                {/* <!-- Manage calls --> */}

                {Object.keys(filteredPermissions || '')?.map((item, idx) => (
                  <div
                    key={`accordion-${idx}`}
                    className="accordion accordion-custom-right"
                    id={`accordionCompany${idx}`}
                  >
                    <div className="accordion-item acc-card shadow-6 bg-white border-0 rounded mb-3 p-2 fs-13px position-relative">
                      <div className="accordion-header bg-white" id={`headingUpdate${idx}`}>
                        <Link
                          to="/"
                          className="accordion-button collapsed head d-flex align-items-center bg-white"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#collapseCompany${idx}`}
                          aria-expanded="false"
                          aria-controls={`collapseCompany${idx}`}
                        >
                          <div className="d-flex align-items-center">
                            <span className="text-primary d-block fs-13px fw-500">
                              {filteredPermissions[item][0].attributes.group}
                            </span>
                          </div>
                        </Link>
                      </div>
                      <div
                        id={`collapseCompany${idx}`}
                        className="accordion-collapse collapse show"
                        aria-labelledby={`headingUpdate${idx}`}
                        data-bs-parent={`#accordionCompany${idx}`}
                      >
                        <div className="accordion-body acc-card-content pt-0">
                          <div className="d-flex mb-3 mt-3 gap-4">
                            <Link
                              to="/"
                              onClick={(e) => {
                                e.preventDefault();

                                if (!role || !filteredPermissions[item]) return;

                                const updatedRole = { ...role };
                                updatedRole.id = parseInt(roleId, Number);

                                if (!updatedRole.relationships?.permissions?.data) {
                                  updatedRole.relationships = {
                                    permissions: { data: [] },
                                  };
                                }

                                // Add all permissions from this group
                                filteredPermissions[item].forEach((permission) => {
                                  const permissionIdInt = parseInt(permission.id, Number);
                                  const existingIndex =
                                    updatedRole.relationships.permissions.data.findIndex(
                                      (p) => p.id === permissionIdInt
                                    );

                                  if (existingIndex === -1) {
                                    updatedRole.relationships.permissions.data.push({
                                      type: 'permissions',
                                      id: permissionIdInt,
                                    });
                                  }
                                });

                                setRole(updatedRole);
                                updateRole(updatedRole);

                                setSelectAll({
                                  state: 'selectAll',
                                  id: item,
                                });
                              }}
                            >
                              Select all
                            </Link>
                            <Link
                              to="/"
                              onClick={(e) => {
                                e.preventDefault();

                                if (!role || !filteredPermissions[item]) return;

                                const updatedRole = { ...role };
                                updatedRole.id = parseInt(roleId, Number);

                                if (!updatedRole.relationships?.permissions?.data) {
                                  updatedRole.relationships = {
                                    permissions: { data: [] },
                                  };
                                }

                                // Remove all permissions from this group
                                filteredPermissions[item].forEach((permission) => {
                                  const permissionIdInt = parseInt(permission.id, Number);
                                  const existingIndex =
                                    updatedRole.relationships.permissions.data.findIndex(
                                      (p) => p.id === permissionIdInt
                                    );

                                  if (existingIndex !== -1) {
                                    updatedRole.relationships.permissions.data.splice(
                                      existingIndex,
                                      1
                                    );
                                  }
                                });

                                setRole(updatedRole);
                                updateRole(updatedRole);

                                setSelectAll({
                                  state: 'clearAll',
                                  id: item,
                                });
                              }}
                            >
                              Clear all
                            </Link>
                          </div>

                          <Permission
                            title={item}
                            id={item}
                            selectAll={selectAll}
                            permissions={filteredPermissions[item]}
                            havePermissions={role?.relationships?.permissions.data.map(
                              (permissin) => permissin.id
                            )}
                            changePermission={(permissionId, check, skipApiCall = false) => {
                              if (!role) return;

                              const updatedRole = { ...role };
                              updatedRole.id = parseInt(roleId, Number);

                              if (!updatedRole.relationships?.permissions?.data) {
                                updatedRole.relationships = {
                                  permissions: { data: [] },
                                };
                              }

                              const permissionIdInt = parseInt(permissionId, Number);
                              const existingIndex =
                                updatedRole.relationships.permissions.data.findIndex(
                                  (permission) => permission.id === permissionIdInt
                                );

                              if (check && existingIndex === -1) {
                                updatedRole.relationships.permissions.data.push({
                                  type: 'permissions',
                                  id: permissionIdInt,
                                });
                              } else if (!check && existingIndex !== -1) {
                                updatedRole.relationships.permissions.data.splice(existingIndex, 1);
                              }

                              setRole(updatedRole);

                              if (!skipApiCall) {
                                updateRole(updatedRole);
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Agent;
