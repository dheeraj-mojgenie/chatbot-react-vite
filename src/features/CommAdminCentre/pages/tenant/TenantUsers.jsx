/* eslint-disable indent */
import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import FilterDropdown from '../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../common/components/common/FilterOption';
import UserDetailModal from '../../components/tenant/modal/UserDetailModal';
import UserDeteteModal from '../../components/tenant/modal/UserDeteteModal';
import TenantUserTable from '../../components/tenant/tenant-deails/TenantUserTable';
import PaginationNew from '../../components/tenant/PaginationNew';
import {
  TenantAllLists,
  TenantUserDelete,
  TenantUsersPaginatedLists,
} from '../../../../common/api-collection/TenantAdmin/Tenant';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import useStore from '../../store';

function TenantUsers() {
  const { setToastAction } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [page, setPage] = useState(1);
  const [tenantUsersPaginatedLists, setTenantUsersPaginatedLists] = useState({
    data: [],
    meta: {},
    isLoading: false,
    included: [],
    initialized: false,
  });
  const [selectedFilter, setSelectedFilter] = useState({
    isEnable: null,
    tenantId: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
  });
  const [tenantAllList, setTenantAllList] = useState([]);
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);

  const [prevSearchTerm, setPrevSearchTerm] = useState('');
  const [prevActiveFilter, setPrevActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
  });

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  function convertSelectboxFormat(rolesData) {
    let rolesArray = rolesData;
    if (!Array.isArray(rolesData)) {
      if (rolesData && rolesData.data && Array.isArray(rolesData.data)) {
        rolesArray = rolesData.data;
      } else if (typeof rolesData === 'object' && rolesData !== null) {
        rolesArray = Array.isArray(Object.values(rolesData))
          ? Object.values(rolesData)
          : [rolesData];
      } else {
        return [];
      }
    }
    const convertedArray = rolesArray
      .map((role) => {
        if (!role) return null;
        try {
          const id = role.id ? parseInt(role.id, 10) : null;
          const name = role.attributes && role.attributes.name ? role.attributes.name : 'Unknown';
          const value = (name || '').toLowerCase().replace(/\s+/g, '_');
          return {
            id,
            attributes: {
              name,
            },
            value,
          };
        } catch (error) {
          return null;
        }
      })
      .filter(Boolean);
    return convertedArray;
  }

  const fetchTenantUsers = useCallback(
    async (searchTermParam = '', pageParam = 1, filterParam = {}) => {
      if (tenantUsersPaginatedLists.isLoading) return;
      setTenantUsersPaginatedLists((prev) => ({
        ...prev,
        isLoading: true,
      }));
      try {
        const response = await TenantUsersPaginatedLists(
          searchTermParam,
          pageParam,
          filterParam?.isEnable || '',
          filterParam?.tenantId || ''
        );
        setTenantUsersPaginatedLists({
          data: response?.data || [],
          links: response?.links,
          meta: {
            pagination: {
              total: response?.total,
              count: (response?.to ?? 0) - (response?.from ?? 0),
              per_page: response?.per_page,
              current_page: response?.current_page,
              total_pages: response?.last_page,
            },
          },
          isLoading: false,
          included: response?.included || [],
          initialized: true,
        });
      } catch (error) {
        setTenantUsersPaginatedLists((prev) => ({
          ...prev,
          isLoading: false,
          initialized: true,
        }));
        const status = error?.response?.status;
        const fallbackMessage = 'Something went wrong!';
        const errorMessage = error?.response?.data?.message || fallbackMessage;

        setToastAction({
          isVisible: true,
          type: 'failed',
          message: status === 500 || status === 404 ? fallbackMessage : errorMessage,
        });
      }
    },
    []
  );

  const loadInitialData = useCallback(async () => {
    try {
      const [usersResponse, tenantsResponse] = await Promise.allSettled([
        TenantUsersPaginatedLists('', 1, '', ''),
        TenantAllLists(),
      ]);
      if (usersResponse.status === 'fulfilled') {
        const response = usersResponse.value;
        setTenantUsersPaginatedLists({
          data: response?.data || [],
          links: response?.links,
          meta: {
            pagination: {
              total: response?.total,
              count: (response?.to ?? 0) - (response?.from ?? 0),
              per_page: response?.per_page,
              current_page: response?.current_page,
              total_pages: response?.last_page,
            },
          },
          isLoading: false,
          included: response?.included || [],
          initialized: true,
        });
      } else {
        setTenantUsersPaginatedLists((prev) => ({
          ...prev,
          isLoading: false,
          initialized: true,
        }));
        const error = usersResponse.reason;
        const status = error?.response?.status;
        const fallbackMessage = 'Failed to load users data!';
        const errorMessage = error?.response?.data?.message || fallbackMessage;
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: status === 500 || status === 404 ? fallbackMessage : errorMessage,
        });
      }
      if (tenantsResponse.status === 'fulfilled') {
        setTenantAllList(tenantsResponse.value?.data || []);
      } else {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: 'Failed to load tenants list!',
        });
      }
      setInitialLoadComplete(true);
    } catch (error) {
      setTenantUsersPaginatedLists((prev) => ({
        ...prev,
        isLoading: false,
        initialized: true,
      }));

      setToastAction({
        isVisible: true,
        message: 'Failed to load initial data.',
        type: 'failed',
      });
      setInitialLoadComplete(true);
    }
  }, [setToastAction]);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (refresh && initialLoadComplete) {
      setTenantUsersPaginatedLists((prev) => ({
        ...prev,
        initialized: false,
      }));
      setPage(1);
      loadInitialData();
    }
  }, [refresh, initialLoadComplete, loadInitialData]);

  useEffect(() => {
    if (tenantUsersPaginatedLists.initialized && page > 1 && initialLoadComplete) {
      fetchTenantUsers(searchTerm, page, activeFilter);
    }
  }, [page, fetchTenantUsers, searchTerm, activeFilter, initialLoadComplete]);

  useEffect(() => {
    const searchChanged = searchTerm !== prevSearchTerm;
    const filterChanged = JSON.stringify(activeFilter) !== JSON.stringify(prevActiveFilter);
    if (
      tenantUsersPaginatedLists.initialized &&
      (searchChanged || filterChanged) &&
      initialLoadComplete
    ) {
      setPage(1);
      fetchTenantUsers(searchTerm, 1, activeFilter);
      setPrevSearchTerm(searchTerm);
      setPrevActiveFilter(activeFilter);
    }
  }, [
    searchTerm,
    activeFilter,
    fetchTenantUsers,
    prevSearchTerm,
    prevActiveFilter,
    initialLoadComplete,
  ]);

  const handleCommonApiCall = async ({
    apiCall,
    data,
    id,
    onSuccess = () => {},
    onError = () => {},
    successMessage = 'Action completed successfully',
  }) => {
    try {
      setIsLoading(true);
      await apiCall(data, id);
      setRefresh((prev) => !prev);
      setToastAction({
        isVisible: true,
        type: 'success',
        message: successMessage,
      });
      onSuccess();
      setIsModalOpen({ isVisible: false, type: '' });
    } catch (error) {
      const status = error?.response?.status;
      const fallbackMessage = 'Something went wrong!';
      const errorMessage = error?.response?.data?.message || fallbackMessage;

      setToastAction({
        isVisible: true,
        type: 'failed',
        message: status === 500 || status === 404 ? fallbackMessage : errorMessage,
      });

      onError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteUser = () => {
    const data = {
      type: 'organizations',
      id: parseInt(isModalOpen?.id, 10),
    };
    handleCommonApiCall({
      apiCall: TenantUserDelete,
      data,
      id: parseInt(isModalOpen?.id, 10),
      successMessage: 'User has been deleted',
    });
  };

  const handleClearFilter = () => {
    setSelectedFilter({
      isEnable: null,
      tenantId: null,
    });
    setActiveFilter({
      isEnable: '',
      tenantId: '',
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      isEnable: null,
      tenantId: null,
    });
  };

  const handleApplyFilter = () => {
    const { isEnable, tenantId } = selectedFilter;
    setActiveFilter({
      isEnable: isEnable?.value ?? '',
      tenantId: tenantId?.id ?? '',
    });
  };

  return (
    <>
      <div className="d-lg-flex align-items-lg-center justify-content-lg-between">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link to="/comm-admin-centre/tenant-sidebar-mobile" className="boxed-icon d-lg-none">
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </Link>
            <span>Users</span>
          </h4>
        </div>
        <div className="d-lg-flex align-items-center gap-3 mt-lg-0 mt-3 d-none">
          <div className="mb-md-0 mb-3">
            <SearchWithBorder
              placeholderText="Search..."
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
              clearBtn={() => {
                setSearchTerm('');
              }}
              searchTerm={searchTerm || ''}
            />
          </div>
          <div>
            <FilterDropdown
              onApplyFilter={handleApplyFilter}
              onClearFilter={handleClearFilter}
              onCloseFilter={handleCloseFilter}
            >
              <FilterOption
                label="Tenants"
                selectedOptionName={
                  selectedFilter?.tenantId ? selectedFilter?.tenantId?.attributes?.name : 'All'
                }
              >
                {convertSelectboxFormat(tenantAllList)?.map((group) => (
                  <li
                    key={group?.id}
                    onClick={() => {
                      setSelectedFilter({
                        ...selectedFilter,
                        tenantId: group,
                      });
                    }}
                    className={`cursor-pointer bg-titan-water-hover
                   color-blue-active-hover rounded ${
                     selectedFilter?.tenantId && selectedFilter?.tenantId?.id === group?.id
                       ? 'active'
                       : ''
                   }`}
                    style={{ padding: '10px', marginBottom: '2px' }}
                  >
                    {group?.attributes?.name}
                  </li>
                ))}
              </FilterOption>
              <FilterOption
                label="Enabled/Disabled"
                selectedOptionName={
                  selectedFilter?.isEnable ? selectedFilter?.isEnable?.attributes?.name : 'All'
                }
              >
                {[
                  { id: 1, attributes: { name: 'Active' }, value: true },
                  { id: 2, attributes: { name: 'Inactive' }, value: false },
                ]?.map((status) => (
                  <li
                    key={status?.id}
                    onClick={() => {
                      setSelectedFilter({
                        ...selectedFilter,
                        isEnable: status,
                      });
                    }}
                    className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                      selectedFilter?.isEnable &&
                      selectedFilter?.isEnable?.id === status?.id &&
                      'active'
                    }`}
                    style={{ padding: '10px', marginBottom: '2px' }}
                  >
                    {status?.attributes?.name}
                  </li>
                ))}
              </FilterOption>
            </FilterDropdown>
          </div>
          <div>
            <Link to="/comm-admin-centre/add-user" className="button__black user-add-button">
              Add
            </Link>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3 mt-3 d-lg-none">
          <div className="w-100">
            <SearchWithBorder
              placeholderText="Search..."
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
              clearBtn={() => {
                setSearchTerm('');
              }}
              searchTerm={searchTerm || ''}
            />
          </div>
          <div
            className="d-flex align-items-center justify-content-end gap-3"
            style={{ width: '137px !important' }}
          >
            <div>
              <FilterDropdown
                onApplyFilter={handleApplyFilter}
                onClearFilter={handleClearFilter}
                onCloseFilter={handleCloseFilter}
              >
                <FilterOption
                  label="Tenants"
                  selectedOptionName={
                    selectedFilter?.tenantId ? selectedFilter?.tenantId?.attributes?.name : 'All'
                  }
                >
                  {convertSelectboxFormat(tenantAllList)?.map((group) => (
                    <li
                      key={group?.id}
                      onClick={() => {
                        setSelectedFilter({
                          ...selectedFilter,
                          tenantId: group,
                        });
                      }}
                      className={`cursor-pointer bg-titan-water-hover
                   color-blue-active-hover rounded ${
                     selectedFilter?.tenantId && selectedFilter?.tenantId?.id === group?.id
                       ? 'active'
                       : ''
                   }`}
                      style={{ padding: '10px', marginBottom: '2px' }}
                    >
                      {group?.attributes?.name}
                    </li>
                  ))}
                </FilterOption>
                <FilterOption
                  label="Enabled/Disabled"
                  selectedOptionName={
                    selectedFilter?.isEnable ? selectedFilter?.isEnable?.attributes?.name : 'All'
                  }
                >
                  {[
                    { id: 1, attributes: { name: 'Active' }, value: true },
                    { id: 2, attributes: { name: 'Inactive' }, value: false },
                  ]?.map((status) => (
                    <li
                      key={status?.id}
                      onClick={() => {
                        setSelectedFilter({
                          ...selectedFilter,
                          isEnable: status,
                        });
                      }}
                      className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                        selectedFilter?.isEnable &&
                        selectedFilter?.isEnable?.id === status?.id &&
                        'active'
                      }`}
                      style={{ padding: '10px', marginBottom: '2px' }}
                    >
                      {status?.attributes?.name}
                    </li>
                  ))}
                </FilterOption>
              </FilterDropdown>
            </div>
            <div>
              <Link to="/comm-admin-centre/add-user" className="button__black user-add-button">
                Add
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <div className="responsive-table">
          {initialLoadComplete && !tenantUsersPaginatedLists?.isLoading && (
            <TenantUserTable
              tenantUserData={tenantUsersPaginatedLists?.data}
              setIsModalOpen={setIsModalOpen}
            />
          )}
        </div>
      </div>

      {(!initialLoadComplete || tenantUsersPaginatedLists?.isLoading) && (
        <div
          style={{
            width: '100%',
            height: 'max-content',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '5rem',
          }}
        >
          <SpinningLoader />
        </div>
      )}

      {tenantUsersPaginatedLists?.data?.length === 0 &&
        !tenantUsersPaginatedLists?.isLoading &&
        tenantUsersPaginatedLists?.initialized && <NoMatchingRecords />}

      <div className="mt-3">
        {!tenantUsersPaginatedLists?.isLoading &&
          tenantUsersPaginatedLists?.meta?.pagination?.total > 0 && (
            <PaginationNew
              handlePagination={handlePaginationFunction}
              currentPage={tenantUsersPaginatedLists?.meta?.pagination?.current_page}
              totalPages={tenantUsersPaginatedLists?.meta?.pagination?.total_pages}
              count={tenantUsersPaginatedLists?.meta?.pagination?.per_page}
            />
          )}
      </div>

      <UserDetailModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'user-detail'}
        userDetail={isModalOpen?.userDetail}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '', userDetail: null });
        }}
      />
      <UserDeteteModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'user-delete'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '', userDetail: null });
        }}
        isLoading={isLoading}
        actionKey={handleDeleteUser}
        title={isModalOpen?.userDetail?.userName}
      />
    </>
  );
}

export default TenantUsers;
