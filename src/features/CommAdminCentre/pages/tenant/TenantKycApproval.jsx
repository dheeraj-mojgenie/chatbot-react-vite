import React, { useEffect, useState, useCallback, useMemo } from 'react';
import KycApprovalHeader from '../../components/tenant/KycApprovalHeader';
import KycApprovalAllTabTable from '../../components/tenant/KycApprovalAllTabTable';
import PaginationNew from '../../components/tenant/PaginationNew';
import { KycApprovalLists } from '../../../../common/api-collection/TenantAdmin/Tenant';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function TenantKycApproval() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
  });

  // Cache for storing all fetched data
  const [dataCache, setDataCache] = useState({});
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [allDataLoaded, setAllDataLoaded] = useState(false);

  const [kycApprovalLists, setKycApprovalLists] = useState({
    data: [],
    meta: {},
    isLoading: false,
    included: [],
  });

  // Add search debounce state
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const mergeDataStructures = useCallback((organizations = [], relatedData = []) => {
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
  }, []);

  // Generate cache key for current filters
  const getCacheKey = useCallback(
    (tab, search, filter, pageNumber) =>
      `${tab}_${search}_${filter.isEnable}_${filter.tenantId}_${pageNumber}`,
    []
  );

  const loadAllInitialData = useCallback(async () => {
    setIsInitialLoading(true);
    const tabs = ['all', 'pending', 'approved', 'rejected'];
    const newCache = {};
    try {
      const promises = tabs.map(async (tab) => {
        try {
          const response = await KycApprovalLists('', 1, '', tab);
          const cacheKey = getCacheKey(tab, '', { isEnable: '', tenantId: '' }, 1);
          newCache[cacheKey] = {
            data: response?.data || [],
            links: response?.links,
            meta: response?.meta,
            included: response?.included,
            timestamp: Date.now(),
          };
          return { tab, success: true };
        } catch (error) {
          return { tab, success: false, error };
        }
      });
      await Promise.all(promises);
      setDataCache(newCache);
      setAllDataLoaded(true);
    } catch (error) {
      // console.error('Failed to load initial data:', error);
    } finally {
      setIsInitialLoading(false);
    }
  }, [getCacheKey]);

  const needsApiCall = useCallback(
    (tab, search, filter, pageNumber) => {
      const cacheKey = getCacheKey(tab, search, filter, pageNumber);
      const cachedData = dataCache[cacheKey];
      if (!cachedData) return true;
      const cacheExpiry = 5 * 60 * 1000;
      const isExpired = Date.now() - cachedData.timestamp > cacheExpiry;

      return isExpired;
    },
    [dataCache, getCacheKey]
  );

  // Fetch data with caching
  const fetchData = useCallback(
    async (tab, search, filter, pageNumber) => {
      const cacheKey = getCacheKey(tab, search, filter, pageNumber);

      // Check if we need to make API call
      if (!needsApiCall(tab, search, filter, pageNumber)) {
        const cachedData = dataCache[cacheKey];
        setKycApprovalLists({
          data: cachedData.data,
          links: cachedData.links,
          meta: cachedData.meta,
          isLoading: false,
          included: cachedData.included,
        });
        setIsSearching(false);
        return;
      }

      // Set loading state
      setKycApprovalLists((prev) => ({ ...prev, isLoading: true }));

      try {
        const response = await KycApprovalLists(search, pageNumber, filter?.isEnable, tab);
        const newData = {
          data: response?.data || [],
          links: response?.links,
          meta: response?.meta,
          included: response?.included,
          timestamp: Date.now(),
        };

        // Update cache
        setDataCache((prev) => ({
          ...prev,
          [cacheKey]: newData,
        }));

        setKycApprovalLists({
          ...newData,
          isLoading: false,
        });
      } catch (error) {
        // console.error('API call failed:', error);
        setKycApprovalLists((prev) => ({ ...prev, isLoading: false }));
      } finally {
        setIsSearching(false);
      }
    },
    [dataCache, getCacheKey, needsApiCall]
  );

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      if (searchTerm !== debouncedSearchTerm) {
        setIsSearching(false);
      }
    }, 300);

    if (searchTerm !== debouncedSearchTerm) {
      setIsSearching(true);
    }

    return () => clearTimeout(timer);
  }, [searchTerm, debouncedSearchTerm]);

  // Reset page when search term or filters change
  useEffect(() => {
    if (debouncedSearchTerm || activeFilter.isEnable || activeFilter.tenantId) {
      setPage(1);
    }
  }, [debouncedSearchTerm, activeFilter]);

  // Filter data locally when possible
  const getFilteredData = useMemo(() => {
    // Don't show cached data if we're searching or filtering
    if (
      !allDataLoaded ||
      debouncedSearchTerm ||
      activeFilter.isEnable ||
      activeFilter.tenantId ||
      isSearching
    ) {
      return null;
    }

    const cacheKey = getCacheKey(activeTab, '', { isEnable: '', tenantId: '' }, 1);
    const cachedData = dataCache[cacheKey];

    if (cachedData) {
      return mergeDataStructures(cachedData.data, cachedData.included);
    }

    return null;
  }, [
    allDataLoaded,
    debouncedSearchTerm,
    activeFilter,
    activeTab,
    dataCache,
    getCacheKey,
    mergeDataStructures,
    isSearching,
  ]);

  // Load initial data on component mount
  useEffect(() => {
    loadAllInitialData();
  }, [loadAllInitialData]);

  // Handle data fetching based on changes
  useEffect(() => {
    if (!allDataLoaded) return; // Wait for initial data to load

    // Check if we should use cached data (no search, no filters, page 1)
    const shouldUseCachedData =
      !debouncedSearchTerm &&
      !activeFilter.isEnable &&
      !activeFilter.tenantId &&
      page === 1 &&
      !isSearching;

    if (shouldUseCachedData && getFilteredData !== null) {
      const cacheKey = getCacheKey(activeTab, '', { isEnable: '', tenantId: '' }, 1);
      const cachedData = dataCache[cacheKey];

      if (cachedData) {
        setKycApprovalLists({
          data: cachedData.data,
          meta: cachedData.meta,
          included: cachedData.included,
          isLoading: false,
        });
      }
      return;
    }

    // Otherwise, fetch data with debounced search term
    if (!isSearching) {
      fetchData(activeTab, debouncedSearchTerm, activeFilter, page);
    }
  }, [
    allDataLoaded,
    activeTab,
    debouncedSearchTerm,
    activeFilter,
    page,
    getFilteredData,
    fetchData,
    dataCache,
    getCacheKey,
    isSearching,
  ]);

  // Determine if we should show loading state
  const showLoading = isInitialLoading || kycApprovalLists.isLoading || isSearching;

  // Determine if we should show table
  const showTable =
    !showLoading &&
    (kycApprovalLists.meta?.pagination?.total > 0 ||
      (getFilteredData && getFilteredData.length > 0));

  // Determine if we should show no records
  const showNoRecords =
    !showLoading && !showTable && allDataLoaded && kycApprovalLists.data?.length === 0;

  // Get current data to display
  const currentData =
    getFilteredData || mergeDataStructures(kycApprovalLists?.data, kycApprovalLists?.included);

  if (isInitialLoading) {
    return (
      <div>
        <KycApprovalHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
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
    <>
      <div>
        <KycApprovalHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
      </div>

      <div className="mt-3">
        {showTable && <KycApprovalAllTabTable data={currentData} isLoading={false} />}
      </div>

      {showLoading && !isInitialLoading && (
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

      {showNoRecords && <NoMatchingRecords />}

      <div className="mt-2">
        {showTable && (
          <PaginationNew
            handlePagination={handlePaginationFunction}
            currentPage={kycApprovalLists.meta?.pagination?.current_page}
            totalPages={kycApprovalLists.meta?.pagination?.total_pages}
            count={kycApprovalLists.meta?.pagination?.per_page}
          />
        )}
      </div>
    </>
  );
}

export default TenantKycApproval;
