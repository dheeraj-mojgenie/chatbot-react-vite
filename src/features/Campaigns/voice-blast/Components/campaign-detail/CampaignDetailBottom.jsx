/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';
import PaginationWithCount from '../../../../../common/components/pagination/PaginationWithCount';
import BotFilter from './BotFilter';
import CampaignDetailBottonTableList from './CampaignDetailBottonTableList';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import { CallDetailsApi } from '../../../../../common/api-collection/Telephony/Campaign';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';

function CampaignDetailBottom({ setToastAction = () => {}, campainId = '' }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [refresh, setRefresh] = useState(false);
  const [page, setPage] = useState(1);
  const [lastUpdatedTime, setLastUpdatedTime] = useState(new Date());
  const [campaignDetails, setCampaignDetails] = useState({
    data: [],
    meta: {},
    isLoading: false,
    included: [],
  });
  const [filterStatus, setFilterStatus] = useState({
    callStatus: '',
  });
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

    const singleObjectRelationships = {
      tryHistories: true,
      relationships: {
        callLogs: true,
      },
    };

    const processRelationships = (relationships, path = []) => {
      if (!relationships || typeof relationships !== 'object') return null;

      // Handle array relationships
      if (Array.isArray(relationships.data)) {
        const results = relationships.data
          .map((item) => {
            if (!item?.type || !item?.id) return null;
            const lookupKey = `${item.type}_${item.id}`;
            if (dataMap[lookupKey]) {
              const relatedItem = dataMap[lookupKey];
              const result = {
                id: relatedItem.id,
                type: relatedItem.type,
                ...(relatedItem.attributes ?? {}),
              };

              // Process nested relationships if they exist
              if (relatedItem.relationships) {
                Object.entries(relatedItem.relationships).forEach(([key, rel]) => {
                  const newPath = [...path, key];
                  result[key] = processRelationships(rel, newPath);
                });
              }

              return result;
            }
            return null;
          })
          .filter(Boolean);

        const shouldConvertToObject = path.reduce(
          (config, key) => (config && config[key] ? config[key] : false),
          singleObjectRelationships
        );

        if (shouldConvertToObject && results.length === 1) {
          return results[0];
        }
        return results;
      }

      // Handle single relationship object
      if (relationships.data && typeof relationships.data === 'object') {
        const item = relationships.data;
        if (!item?.type || !item?.id) return null;
        const lookupKey = `${item.type}_${item.id}`;
        if (dataMap[lookupKey]) {
          const relatedItem = dataMap[lookupKey];
          const result = {
            id: relatedItem.id,
            type: relatedItem.type,
            ...(relatedItem.attributes ?? {}),
          };

          // Process nested relationships if they exist
          if (relatedItem.relationships) {
            Object.entries(relatedItem.relationships).forEach(([key, rel]) => {
              const newPath = [...path, key];
              result[key] = processRelationships(rel, newPath);
            });
          }

          return result;
        }
        return null;
      }

      return null;
    };

    return organizations.map((org) => {
      const restructuredOrg = {
        type: org?.type ?? 'unknown',
        id: org?.id ?? 'unknown',
        ...(org?.attributes ?? {}),
      };

      // Process all relationships recursively
      if (org?.relationships && typeof org.relationships === 'object') {
        Object.keys(org.relationships).forEach((relationshipKey) => {
          const processed = processRelationships(org.relationships[relationshipKey], [
            relationshipKey,
          ]);
          restructuredOrg[relationshipKey] = processed;
        });
      }

      return restructuredOrg;
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      setCampaignDetails({ ...campaignDetails, isLoading: true });
      try {
        const responseData = await CallDetailsApi(
          searchTerm,
          page,
          filterStatus?.callStatus,
          campainId
        );
        setCampaignDetails({
          data: responseData?.data || [],
          meta: responseData?.meta || {},
          isLoading: false,
          included: responseData?.included || [],
        });
        setLastUpdatedTime(new Date());
      } catch (error) {
        setCampaignDetails({
          ...campaignDetails,
          isLoading: false,
          data: [],
        });
        setLastUpdatedTime(new Date());
      }
    };

    fetchData();
  }, [campainId, refresh, searchTerm, page, filterStatus?.callStatus]);

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const getMinutesSinceLastUpdate = () => {
    const now = new Date();
    const diffMs = now - lastUpdatedTime;
    const diffMins = Math.floor(diffMs / 60000);
    return diffMins;
  };

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-3">
        <h5 className="m-0 fs-14px fw-500 mb-sm-0 mb-2">Call Details</h5>
        <div className="d-flex align-items-center gap-3 flex-wrap mt-md-0 mt-2">
          <div className="d-flex align-items-center gap-3 campaign-bottom-search-outer">
            <div>
              <BotFilter filterStatus={filterStatus} setFilterStatus={setFilterStatus} />
            </div>
            <div className="campaign-bottom-search" style={{ width: '300px', marginTop: '1px' }}>
              <SearchWithBorder
                placeholderText="Search by number or name"
                searchTerm={searchTerm}
                onChange={(e) => {
                  e.preventDefault();
                  setSearchTerm(e?.target.value);
                }}
                clearBtn={() => {
                  setSearchTerm('');
                }}
              />
            </div>
          </div>
          <div className="d-flex align-items-center justify-content-end gap-2">
            <p className="m-0 text-secondary">
              Last updated: {getMinutesSinceLastUpdate()} min ago
            </p>
            <div
              className="h-4 w-4 rounded d-flex align-items-center justify-content-center cursor-pointer voice-main-back-btn bg-black-hover"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              title="Refresh"
              style={{ background: '#8190B7' }}
              onClick={() => {
                setRefresh(!refresh);
              }}
            >
              <img src="/campaign/refresh.svg" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="mt-4 table-responsive">
          <table className="predective-detail-table" width="100%" cellPadding="0" cellSpacing="0">
            <thead>
              <tr>
                <th className="p-3 ps-0 border-bottom">Number</th>
                <th className="p-3 border-bottom">Name</th>
                <th className="p-3 border-bottom">Called on</th>
                <th className="p-3 border-bottom">Call Duration</th>
                <th className="p-3 border-bottom">Call Status</th>
                <th className="p-3 border-bottom">Call Recording</th>
              </tr>
            </thead>
            <tbody>
              {!campaignDetails.isLoading &&
                Array.isArray(campaignDetails?.data) &&
                mergeDataStructures(campaignDetails?.data, campaignDetails?.included)?.map(
                  (detail, index) => (
                    <CampaignDetailBottonTableList
                      key={`${detail?.id || index}`}
                      number={`+ ${detail?.country_code || 91} ${detail?.number || ''}`}
                      name={detail?.name || 'N/A'}
                      calledOn={detail?.last_tried_at || 'N/A'}
                      callLogs={detail?.tryHistories?.callLogs || 'N/A'}
                      callStatus={detail?.status || 'N/A'}
                      callRecording={detail?.recording_url}
                      setToastAction={setToastAction}
                    />
                  )
                )}
              {!campaignDetails?.isLoading &&
                (!Array.isArray(campaignDetails?.data) || campaignDetails?.data?.length === 0) && (
                  <tr>
                    <td colSpan="6">
                      <NoMatchingRecords />
                    </td>
                  </tr>
                )}
            </tbody>
          </table>
          {campaignDetails.isLoading && (
            <div
              style={{
                backgroundColor: 'white',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                height: '100%',
                marginTop: '20px',
              }}
            >
              <SpinningLoader />
            </div>
          )}
        </div>
        {campaignDetails?.data?.length > 0 && !campaignDetails?.isLoading && (
          <PaginationWithCount
            handlePagination={handlePaginationFunction}
            currentPage={campaignDetails?.meta?.pagination?.current_page}
            totalPages={campaignDetails?.meta?.pagination?.total_pages}
            count={campaignDetails?.meta?.pagination?.per_page}
            recordCount={campaignDetails?.meta?.pagination?.count}
            totalCount={campaignDetails?.meta?.pagination?.total}
          />
        )}
      </div>
    </div>
  );
}

export default CampaignDetailBottom;
