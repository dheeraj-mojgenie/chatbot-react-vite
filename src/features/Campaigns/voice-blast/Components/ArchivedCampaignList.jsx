import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';

import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import PaginationWithCount from '../../../../common/components/pagination/PaginationWithCount';
import VoiceListItem from './VoiceListItem';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function ArchivedCampaignList({
  voiceBlast,
  predictiveDialing,
  voiceBlastListTerm,
  predictiveListTerm,
  setPredictiveListTerm,
  setVoiceBlastListTerm,
  handlePaginationFunction,
  handleCampaignUnarchive,
}) {
  const [activeList, setActiveList] = useState([]);
  const [paginationList, setPaginationList] = useState([]);
  const [activeTab, setActiveTab] = useState(false);

  useEffect(() => {
    setActiveList(activeTab ? predictiveDialing : voiceBlast);
    setPaginationList(
      activeTab ? predictiveDialing?.meta?.pagination : voiceBlast?.meta?.pagination
    );
  }, [activeTab, voiceBlast, predictiveDialing]);

  const handleSearchChange = (e) => {
    if (activeTab) {
      setPredictiveListTerm(e.target.value);
    } else {
      setVoiceBlastListTerm(e.target.value);
    }
  };

  const handleClearSearch = () => {
    if (activeTab) {
      setPredictiveListTerm('');
    } else {
      setVoiceBlastListTerm('');
    }
  };

  return (
    <div className="p-4 bg-white rounded h-100 scroll-custom">
      <div className="d-flex align-items-md-center align-items-stretch justify-content-between gap-md-4 gap-2 mb-3 flex-md-row flex-column">
        <div className="d-flex gap-3">
          <Link to="/campaigns/voice-blast/" className="d-lg-none cursor-pointer">
            <img className="voiceBlast-banner-back" src="/call-flows-hours/ArrowLeft.svg" alt="" />
          </Link>
          <div>
            <h4 className="fs-15px fw-500 text-primary mt-0 mb-2">Call Campaign</h4>
          </div>
        </div>
      </div>
      <div>
        <ul
          className="campaign-banner-tab d-flex gap-4 pb-2 mb-4"
          style={{ borderBottom: '1px solid #C3CEE9' }}
        >
          <li
            className={`fs-13px fw-500 cursor-pointer ${!activeTab && 'color-blue-active'}`}
            onClick={() => setActiveTab(false)}
          >
            Voice Blast
          </li>
          <li
            className={`fs-13px fw-500 cursor-pointer ${activeTab && 'color-blue-active'}`}
            onClick={() => setActiveTab(true)}
          >
            Predictive Dialing
          </li>
        </ul>
      </div>
      <div className="search-header d-flex align-items-sm-center align-items-start justify-content-between flex-sm-row flex-column">
        <div className="d-flex align-items-center gap-3">
          <div style={{ maxWidth: '300px' }}>
            <SearchWithBorder
              placeholderText="Search component"
              searchTerm={activeTab ? predictiveListTerm : voiceBlastListTerm}
              onChange={handleSearchChange}
              clearBtn={handleClearSearch}
            />
          </div>
        </div>
      </div>
      <div className="mt-4">
        {activeList?.data?.map((item) => (
          <VoiceListItem
            chart
            key={item.id}
            itemKey={item.id}
            title={item?.attributes?.name}
            type={item.attributes?.is_archived ? { archived: true } : { archived: false }}
            campaignData={item}
            createdAt={moment(item?.attributes?.starts_at).format('DD-MM-YYYY ')}
            endsAt={item?.attributes?.ends_at}
            submitBtn={handleCampaignUnarchive}
          />
        ))}
        {activeList?.isLoading ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '10px',
            }}
          >
            <SpinningLoader />
          </div>
        ) : null}
        {activeList?.data?.length === 0 && activeList?.isLoading === false && <NoMatchingRecords />}
      </div>
      <div>
        {activeList?.data?.length !== 0 && activeList?.isLoading === false && (
          <PaginationWithCount
            handlePagination={handlePaginationFunction}
            currentPage={paginationList?.current_page}
            totalPages={paginationList?.total_pages}
            count={paginationList?.per_page}
            recordCount={paginationList?.count}
            totalCount={paginationList?.total}
          />
        )}
      </div>
    </div>
  );
}

export default ArchivedCampaignList;
