import React, { useState, useEffect, useCallback } from 'react';
import TenantTabHeaderSection from '../../components/tenant/tenant-pages/TenantTabHeaderSection';
import TenantsAllTabContent from '../../components/tenant/tenant-pages/TenantAllTabContent';
import TenantFavoutiteTabContent from '../../components/tenant/tenant-pages/TenantFavoutiteTabContent';
import TenantRestrictedTabContent from '../../components/tenant/tenant-pages/TenantRestrictedTabContent';
import TenantActivateDeactivateModal from '../../components/tenant/modal/ActivateDeactivateModal';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import TenantRestrictModal from '../../components/tenant/modal/RestrictModal';
import TenantDeleteModal from '../../components/tenant/modal/TenantDeleteModal';
import TenantUnblockModal from '../../components/tenant/modal/TenantUnblockModal';
import PaginationNew from '../../components/tenant/PaginationNew';
import {
  ManageTenantsDelete,
  TenantPaginatedLists,
  TenantsActivation,
  ToggleFavourite,
  ToggleRestriction,
} from '../../../../common/api-collection/TenantAdmin/Tenant';
import useStore from '../../store';

function Tenant() {
  const { setToastAction } = useStore();
  const [activeTab, setActiveTab] = useState('all');
  const [tabData, setTabData] = useState({
    all: {
      data: [],
      meta: {},
      isLoading: false,
      included: [],
      page: 1,
      initialized: false,
      hasInitialLoad: false,
    },
    favourites: {
      data: [],
      meta: {},
      isLoading: false,
      included: [],
      page: 1,
      initialized: false,
      hasInitialLoad: false,
    },
    restricted: {
      data: [],
      meta: {},
      isLoading: false,
      included: [],
      page: 1,
      initialized: false,
      hasInitialLoad: false,
    },
  });
  const [refresh, setRefresh] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: ' ' });
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
  });
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [prevSearchTerm, setPrevSearchTerm] = useState('');
  const [prevActiveFilter, setPrevActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
  });
  const currentTabData = tabData[activeTab];

  const handlePaginationFunction = (newPage) => {
    setTabData((prev) => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        page: newPage,
      },
    }));
  };

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    setSearchTerm('');
    setActiveFilter({
      isEnable: '',
      tenantId: '',
    });
    setPrevSearchTerm('');
    setPrevActiveFilter({
      isEnable: '',
      tenantId: '',
    });
  };

  const mergeDataStructures = (organizations = [], relatedData = []) => {
    if (!Array.isArray(organizations)) return [];
    if (!Array.isArray(relatedData)) {
      return organizations.map((org) => ({
        ...org.attributes,
        type: org.type,
        id: org.id,
      }));
    }
    const dataMap = {};
    relatedData.forEach((item) => {
      if (!item || typeof item !== 'object' || !item.id || !item.type) return;
      const key = `${item.type}_${item.id}`;
      dataMap[key] = item;
    });
    const mergedData = JSON.parse(JSON.stringify(organizations));
    return mergedData.map((org) => {
      const restructuredOrg = {
        type: org?.type ?? 'unknown',
        id: org?.id ?? 'unknown',
        ...(org?.attributes ?? {}),
      };
      if (org?.relationships && typeof org.relationships === 'object') {
        Object.keys(org.relationships).forEach((relationshipKey) => {
          const relationship = org.relationships[relationshipKey];
          if (!relationship || typeof relationship !== 'object') return;
          const relationData = relationship.data;
          if (relationData === null) {
            restructuredOrg[relationshipKey] = null;
            return;
          }
          if (!relationData?.type || !relationData?.id) return;
          const lookupKey = `${relationData.type}_${relationData.id}`;
          if (dataMap[lookupKey]) {
            restructuredOrg[relationshipKey] = {
              id: dataMap[lookupKey].id,
              type: dataMap[lookupKey].type,
              ...(dataMap[lookupKey].attributes ?? {}),
            };
          }
        });
      }
      return restructuredOrg;
    });
  };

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

  const fetchTabData = useCallback(
    async (tabName, searchTermParam = '', filterParam = {}, pageParam = 1) => {
      const tabInfo = tabData[tabName];
      if (tabInfo.isLoading) return;
      setTabData((prev) => ({
        ...prev,
        [tabName]: {
          ...prev[tabName],
          isLoading: true,
        },
      }));
      try {
        const response = await TenantPaginatedLists(
          searchTermParam,
          pageParam,
          filterParam?.isEnable || '',
          filterParam?.tenantId || '',
          tabName
        );
        setTabData((prev) => ({
          ...prev,
          [tabName]: {
            ...prev[tabName],
            data: response?.data || [],
            links: response?.links,
            meta: response?.meta,
            isLoading: false,
            included: response?.included,
            initialized: true,
            hasInitialLoad: true,
            page: pageParam,
          },
        }));
      } catch (error) {
        setTabData((prev) => ({
          ...prev,
          [tabName]: {
            ...prev[tabName],
            isLoading: false,
            initialized: true,
            hasInitialLoad: true,
          },
        }));

        if (error?.response?.status === 500 || error?.response?.status === 404) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message || 'Something went wrong!',
          });
        }
      }
    },
    []
  );

  const loadAllTabsInitially = useCallback(async () => {
    try {
      setTabData((prev) => ({
        all: { ...prev.all, isLoading: true },
        favourites: { ...prev.favourites, isLoading: true },
        restricted: { ...prev.restricted, isLoading: true },
      }));
      const tabPromises = ['all', 'favourites', 'restricted'].map(async (tabName) => {
        try {
          const response = await TenantPaginatedLists('', 1, '', '', tabName);
          return { tabName, response, success: true };
        } catch (error) {
          return { tabName, error, success: false };
        }
      });
      const results = await Promise.allSettled(tabPromises);
      results.forEach((result) => {
        if (result.status === 'fulfilled') {
          const { tabName, response, success, error } = result.value;
          setTabData((prev) => ({
            ...prev,
            [tabName]: {
              ...prev[tabName],
              data: success ? response?.data || [] : [],
              links: success ? response?.links : {},
              meta: success ? response?.meta : {},
              isLoading: false,
              included: success ? response?.included : [],
              initialized: true,
              hasInitialLoad: true,
            },
          }));
          if (!success && error) {
            const status = error?.response?.status;
            if (status === 500 || status === 404) {
              setToastAction({
                isVisible: true,
                message: `Failed to load ${tabName} data. Something went wrong.`,
                type: 'failed',
              });
            } else {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: error?.response?.data?.message || `Failed to load ${tabName} data.`,
              });
            }
          }
        }
      });
      setInitialLoadComplete(true);
    } catch (error) {
      // Fallback error handling
      setToastAction({
        isVisible: true,
        message: 'Failed to load initial data.',
        type: 'failed',
      });
      setInitialLoadComplete(true);
    }
  }, [setToastAction]);

  useEffect(() => {
    loadAllTabsInitially();
  }, []);

  useEffect(() => {
    if (refresh && initialLoadComplete) {
      setTabData((prev) => ({
        all: {
          ...prev.all,
          initialized: false,
          page: 1,
          hasInitialLoad: false,
        },
        favourites: {
          ...prev.favourites,
          initialized: false,
          page: 1,
          hasInitialLoad: false,
        },
        restricted: {
          ...prev.restricted,
          initialized: false,
          page: 1,
          hasInitialLoad: false,
        },
      }));
      loadAllTabsInitially();
    }
  }, [refresh, initialLoadComplete, loadAllTabsInitially]);

  useEffect(() => {
    const currentTab = tabData[activeTab];
    if (currentTab.hasInitialLoad && currentTab.page > 1 && initialLoadComplete) {
      fetchTabData(activeTab, searchTerm, activeFilter, currentTab.page);
    }
  }, [currentTabData.page, fetchTabData, activeTab, searchTerm, activeFilter, initialLoadComplete]);

  useEffect(() => {
    const currentTab = tabData[activeTab];
    const searchChanged = searchTerm !== prevSearchTerm;
    const filterChanged = JSON.stringify(activeFilter) !== JSON.stringify(prevActiveFilter);
    if (currentTab.hasInitialLoad && (searchChanged || filterChanged) && initialLoadComplete) {
      setTabData((prev) => ({
        ...prev,
        [activeTab]: {
          ...prev[activeTab],
          page: 1,
        },
      }));
      fetchTabData(activeTab, searchTerm, activeFilter, 1);
      setPrevSearchTerm(searchTerm);
      setPrevActiveFilter(activeFilter);
    }
  }, [
    searchTerm,
    activeFilter,
    fetchTabData,
    activeTab,
    prevSearchTerm,
    prevActiveFilter,
    initialLoadComplete,
  ]);

  const handleDeleteTenant = () => {
    const data = {
      type: 'organizations',
      id: parseInt(isModalOpen?.id, 10),
    };
    handleCommonApiCall({
      apiCall: ManageTenantsDelete,
      data,
      id: parseInt(isModalOpen?.id, 10),
      successMessage: 'Plan has been deleted',
    });
  };

  const handleToggleFavourite = (id, favStatus) => {
    const data = {
      type: 'organizations',
      attributes: { id, is_favourite: favStatus },
    };

    handleCommonApiCall({
      apiCall: ToggleFavourite,
      data,
      id,
      successMessage: `Plan has been ${
        favStatus === true ? 'add to favourites' : 'remove from favourites'
      }`,
    });
  };

  const handleToggleRestriction = (reason = '') => {
    const id = parseInt(isModalOpen?.id, 10);
    const data = {
      type: 'organizations',
      attributes: {
        id,
        is_restricted: isModalOpen?.isRestricted,
        restriction_reason: reason,
      },
    };
    handleCommonApiCall({
      apiCall: ToggleRestriction,
      data,
      id,
      successMessage: `Plan has been ${
        isModalOpen?.isRestricted === false ? 'UnRestricted' : 'Restricted'
      }`,
      onSuccess: () => {
        setIsModalOpen({ isVisible: false, type: ' ' });
      },
    });
  };

  const handleToggleActivation = () => {
    const data = {
      type: 'organizations',
      attributes: {
        id: parseInt(isModalOpen?.id, 10),
        is_active: isModalOpen?.status,
      },
    };
    handleCommonApiCall({
      apiCall: TenantsActivation,
      data,
      id: parseInt(isModalOpen?.id, 10),
      successMessage: `Plan has been ${
        isModalOpen?.type === 'deactivate-tenant' ? 'deactivated' : 'activated'
      }`,
    });
  };

  if (!initialLoadComplete) {
    return (
      <div>
        <TenantTabHeaderSection
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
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
      </div>
    );
  }

  return (
    <div>
      <div>
        <TenantTabHeaderSection
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
      </div>

      {!currentTabData.isLoading && activeTab === 'all' && (
        <TenantsAllTabContent
          data={mergeDataStructures(currentTabData.data, currentTabData.included)}
          setIsModalOpen={setIsModalOpen}
          buttonStatus={handleToggleFavourite}
          isLoading={isLoading}
        />
      )}

      {!currentTabData.isLoading && activeTab === 'favourites' && (
        <TenantFavoutiteTabContent
          data={mergeDataStructures(currentTabData.data, currentTabData.included)}
          setIsModalOpen={setIsModalOpen}
          buttonStatus={handleToggleFavourite}
          isLoading={isLoading}
        />
      )}

      {!currentTabData.isLoading && activeTab === 'restricted' && (
        <TenantRestrictedTabContent
          data={mergeDataStructures(currentTabData.data, currentTabData.included)}
          setIsModalOpen={setIsModalOpen}
          buttonStatus={handleToggleFavourite}
          isLoading={isLoading}
        />
      )}

      {currentTabData.isLoading && initialLoadComplete && (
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

      {currentTabData.data?.length === 0 &&
        !currentTabData.isLoading &&
        currentTabData.initialized && <NoMatchingRecords />}

      <div className="mt-2">
        {!currentTabData.isLoading && currentTabData.meta?.pagination?.total > 0 && (
          <PaginationNew
            handlePagination={handlePaginationFunction}
            currentPage={currentTabData.meta?.pagination?.current_page}
            totalPages={currentTabData.meta?.pagination?.total_pages}
            count={currentTabData.meta?.pagination?.per_page}
          />
        )}
      </div>

      <TenantActivateDeactivateModal
        isVisible={
          isModalOpen?.isVisible &&
          (isModalOpen?.type === 'deactivate-tenant' || isModalOpen?.type === 'activate-tenant')
        }
        type={isModalOpen?.type}
        isLoading={isLoading}
        title={isModalOpen?.title}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        actionKey={handleToggleActivation}
      />
      <TenantRestrictModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'restrict-tenant'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        isLoading={isLoading}
        actionKey={handleToggleRestriction}
        title={isModalOpen?.title}
      />
      <TenantDeleteModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'delete-tenant'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        isLoading={isLoading}
        actionKey={handleDeleteTenant}
        title={isModalOpen?.title}
      />
      <TenantUnblockModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'unblock-tenant'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        isLoading={isLoading}
        actionKey={handleToggleRestriction}
        title={isModalOpen?.title}
      />
    </div>
  );
}

export default Tenant;
