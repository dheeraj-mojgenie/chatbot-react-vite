/* eslint-disable indent */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import PaginationWithCount from '../../../../common/components/pagination/PaginationWithCount';
import VoiceListItem from './VoiceListItem';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import UpcomingVoiceListItem from './upcomming-VoiceBlastList/UpcomingVoiceListItem';

function VoiceList({
  showModal,
  setShowModal,
  onClose,
  filterKey,
  searchValue,
  setSearchTerm,
  campaignData,
  upcomingCampaignData,
  upcomingLoader,
  handlePaginationFunction,
  filterStatus,
  setFilterStatus,
}) {
  const [toggleDropdown, setToggleDropdown] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState([]);

  const selectboxRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef?.current && !selectboxRef?.current.contains(event?.target)) {
        setToggleDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef]);

  const handleChannelSelection = (channel) => {
    const isSelected = selectedChannels?.includes(channel);
    if (isSelected) {
      setSelectedChannels(selectedChannels?.filter((selected) => selected !== channel));
    } else {
      setSelectedChannels([...selectedChannels, channel]);
    }
  };

  const handleApply = () => {
    setFilterStatus({
      VoiceBlast: filterKey === 'voice-blast' ? selectedChannels : [],
      PredictiveDialing: filterKey === 'predictive-dialing' ? selectedChannels : [],
      isActiveVoiceBlast: filterKey === 'voice-blast',
      isActivePredictiveDialing: filterKey === 'predictive-dialing',
      type: filterKey,
    });
    setToggleDropdown(false);
  };

  const handleClear = () => {
    setSelectedChannels([]);
  };

  const handleClose = () => {
    setFilterStatus({
      VoiceBlast: [],
      PredictiveDialing: [],
      isActiveVoiceBlast: filterKey === 'voice-blast' && false,
      isActivePredictiveDialing: filterKey === 'predictive-dialing' && false,
      type: filterKey,
    });
  };

  return (
    <div className="p-4 bg-white rounded h-100 scroll-custom">
      <div className="d-flex align-items-md-start align-items-stretch justify-content-between gap-md-4 gap-2 mb-3 flex-md-row flex-column">
        <div className="d-flex gap-3">
          <div className="d-lg-none cursor-pointer" onClick={onClose}>
            <img className="voiceBlast-banner-back" src="/assets/ArrowLeft.svg" alt="" />
          </div>
          <div>
            <h4 className="fs-15px fw-500 text-primary mt-0 mb-2">
              {filterKey === 'voice-blast' ? 'Voice Blast' : 'Call Campaign'}
            </h4>
            <p className="fs-13px mt-0 mb-md-2 mb-2 text-secondary">
              Perform campaign by automated calls(voice blast) or by agent or groups (predictive
              dialing).
            </p>
          </div>
        </div>
        <div>
          <Link
            to={`start-voice-blast/${filterKey}`}
            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px text-nowrap d-block"
          >
            New Campaign
          </Link>
        </div>
      </div>

      <div className="search-header d-flex align-items-sm-center align-items-start justify-content-between flex-sm-row flex-column">
        <div className="d-flex align-items-center gap-3" ref={selectboxRef}>
          <div className="campaign-searchbar">
            <SearchWithBorder
              placeholderText="Search Campaign"
              searchTerm={searchValue}
              onChange={(e) => {
                e.preventDefault();
                setSearchTerm(e?.target.value);
              }}
              clearBtn={() => {
                setSearchTerm('');
              }}
            />
          </div>
          <div>
            <div
              id="roleSelection"
              className={`filter-wrap ${
                (filterKey === 'voice-blast' && filterStatus?.isActiveVoiceBlast) ||
                (filterKey === 'predictive-dialing' && filterStatus?.isActivePredictiveDialing)
                  ? 'd-none'
                  : ''
              }`}
            >
              <a
                href="#/"
                className={`filter-btn p-10px fw-medium rounded-3 border role-selection ${
                  toggleDropdown ? 'show role-selection-active' : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setToggleDropdown(!toggleDropdown);
                }}
              >
                <span className="filter-text " />
                <img className="ps-0" src="/assets/black-filter.svg" alt="" />
              </a>
              <ul
                className={`dropdown-menu p-4 dropdown-filter mt-3  ${
                  toggleDropdown ? 'show' : ''
                }`}
              >
                <div className="d-flex flex-column">
                  <div className="mb-3">
                    <div className="select_channels">
                      <h6 className="fw-normal">Select channel</h6>
                      <div className="d-flex gap-2 flex-wrap">
                        {[
                          { id: 0, label: 'All', value: null },
                          { id: 1, label: 'Published', value: 'published' },
                          { id: 2, label: 'Completed', value: 'completed' },
                          { id: 3, label: 'In Progress', value: 'in progress' },
                          { id: 4, label: 'Failed', value: 'failed' },
                          { id: 5, label: 'Paused', value: 'paused' },
                          { id: 6, label: 'Draft', value: 'draft' },
                        ].map((item) => (
                          <div key={item?.id}>
                            <input
                              type="checkbox"
                              className="btn-check btn-channel"
                              id={`btn-check-${item?.label}`}
                              autoComplete="off"
                              onChange={() => {
                                handleChannelSelection(item?.value);
                              }}
                              checked={selectedChannels.includes(item?.value) || false}
                            />
                            <label
                              className="btn btn-outline-primary"
                              htmlFor={`btn-check-${item?.label}`}
                            >
                              {item?.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-flex flex-column">
                  <div className="setting-buttons d-flex align-items-end mt-4">
                    <button
                      id="applyBtn"
                      type="button"
                      className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                      onClick={handleApply}
                      disabled={selectedChannels?.length === 0}
                    >
                      Apply
                    </button>
                    <button
                      type="button"
                      id="roleCancel"
                      className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                      onClick={handleClear}
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </ul>
            </div>
            <div
              id="selectedRole"
              className={`${
                (filterKey === 'voice-blast' && filterStatus?.isActiveVoiceBlast) ||
                (filterKey === 'predictive-dialing' && filterStatus?.isActivePredictiveDialing)
                  ? ''
                  : 'd-none'
              }`}
            >
              <a
                href="#/"
                className="p-10px rounded text-blue-active border border-blue-active position-relative"
                onClick={(e) => {
                  e.preventDefault();
                  handleClose();
                }}
              >
                <span className="position-absolute top-0 start-100 translate-middle p-5px bg-blue-active border border-light rounded-circle">
                  <span className="visually-hidden">New alerts</span>
                </span>
                <span className="filter-text" />
                <img alt="" id="clearFilter" className="" src="/assets/close-blue.svg" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* {filterKey === 'predictive-dialing' && ( */}
      <div className="mb-5 pt-4">
        <h4 className="fs-13px fw-500 mb-3">
          Upcoming Campaigns (
          {Array.isArray(upcomingCampaignData) ? upcomingCampaignData?.length : 0})
        </h4>
        {upcomingLoader && (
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
        )}
        {!upcomingLoader &&
          Array.isArray(upcomingCampaignData) &&
          upcomingCampaignData.length > 0 && (
            <>
              {upcomingCampaignData.map((item) => (
                <UpcomingVoiceListItem
                  key={item?.id}
                  campaignId={item?.id}
                  itemKey={item?.id}
                  filterKey={filterKey}
                  showModal={showModal}
                  title={item?.attributes?.name}
                  endsAt={item?.attributes?.ends_at}
                  isBtnColor={item?.isBtnColor}
                  setShowModal={setShowModal}
                  createdAt={moment(item?.attributes?.created_at).format('DD/MM/YYYY, hh:mm A')}
                />
              ))}
            </>
          )}
        {!upcomingLoader &&
          (!Array.isArray(upcomingCampaignData) || upcomingCampaignData.length === 0) && (
            <div className="w-100 upcoming-campaign-list pb-2">
              <NoMatchingRecords />
            </div>
          )}
      </div>
      {/* )} */}

      <div className="mt-4">
        {/* {filterKey === 'predictive-dialing' && ( */}
        <h4 className="fs-13px fw-500 mb-3">Previous Campaigns</h4>
        {/* )} */}
        {campaignData?.isLoading && (
          <div className="d-flex align-items-center justify-content-center mt-4">
            <SpinningLoader />
          </div>
        )}
        {!campaignData?.isLoading &&
          Array.isArray(campaignData?.data) &&
          campaignData?.data?.length > 0 && (
            <div className="campaign-cards">
              {campaignData?.data?.map((item) => (
                <VoiceListItem
                  chart
                  key={item?.id}
                  itemKey={item?.id}
                  filterKey={filterKey}
                  type={item?.attributes?.is_active ? { active: true } : { inactive: true }}
                  status={item?.attributes?.status}
                  title={item?.attributes?.name}
                  endsAt={item?.attributes?.ends_at}
                  setShowModal={setShowModal}
                  createdAt={moment(item?.attributes?.created_at).format('DD-MM-YYYY hh:mm A')}
                />
              ))}
            </div>
          )}
        {!campaignData?.isLoading &&
          (!Array.isArray(campaignData?.data) || campaignData?.data?.length === 0) && (
            <div className="mt-3 pb-2">
              <NoMatchingRecords />
            </div>
          )}
      </div>
      <div>
        {campaignData?.meta?.pagination?.total > 0 && (
          <PaginationWithCount
            handlePagination={handlePaginationFunction}
            currentPage={campaignData?.meta?.pagination?.current_page}
            totalPages={campaignData?.meta?.pagination?.total_pages}
            count={campaignData?.meta?.pagination?.per_page}
            recordCount={campaignData?.meta?.pagination?.count}
            totalCount={campaignData?.meta?.pagination?.total}
          />
        )}
      </div>
    </div>
  );
}

export default VoiceList;
