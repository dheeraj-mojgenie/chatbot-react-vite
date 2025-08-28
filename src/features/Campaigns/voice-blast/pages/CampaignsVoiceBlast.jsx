/* eslint-disable indent */
import React, { useEffect, useLayoutEffect, useState } from 'react';
import Layout from '../../../../common/layout';
import {
  ActivateCampaignModal,
  AnalysisCampaignModal,
  ArchiveCampaignModal,
  DeactivateCampaignModal,
  DeleteCampaignModal,
  DuplicateCampaignModal,
  FirstCampaignModal,
} from '../Components/CamaignModals';
import Sidebar from '../Components/Sidebar';
import CampaignBanner from '../Components/CampaignBanner';
import VoiceList from '../Components/VoiceList';
import {
  TelephonyCampaignVoiceBlast,
  TelephonyCampaignsPredictiveDialing,
  CampaignActivate,
  CampaignDeactivate,
  CampaignDuplicate,
  CampaignArchive,
  DeleteContactList,
  TelephonyUpcomingCampaigns,
} from '../../../../common/api-collection/Telephony/Campaign';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';

function CampaignsVoiceBlast() {
  const [show, setShow] = useState({ isVisible: false, type: 'voiceBlast' });
  const [showModal, setShowModal] = useState({ isVisible: true, type: 'voice-Modal' });
  const [isSubmitted, setIsSubmitted] = useState({ isLoading: false, type: '' });
  const [screenType, setScreenType] = useState('');
  const [searchVoiceBlastTerm, setSearchVoiceBlastTerm] = useState('');
  const [searchPredictiveDialingTerm, setSearchPredictiveDialingTerm] = useState('');

  const [filterKey, setFilterKey] = useState('voice-blast');
  const [refresh, setRefresh] = useState(false);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [page, setPage] = useState(1);

  const [listAllVoiceBlast, setListAllVoiceBlast] = useState({
    data: [],
    isLoading: false,
  });

  const [paginatedVoiceBlastShow, setPaginatedVoiceBlastShow] = useState({
    data: [],
    included: {},
    meta: {},
    isLoading: false,
  });

  const [listAllPredictiveDialing, setListAllPredictiveDialing] = useState({
    data: [],
    isLoading: false,
  });

  const [paginatedPredictiveDialingShow, setPaginatedPredictiveDialingShow] = useState({
    data: [],
    included: {},
    meta: {},
    isLoading: false,
  });

  const [paginatedUpcomingCampaigns, setPaginatedUpcomingCampaigns] = useState({
    data: [],
    included: {},
    meta: {},
    isLoading: false,
  });

  const [filterStatus, setFilterStatus] = useState({
    VoiceBlast: [],
    PredictiveDialing: [],
    isActiveVoiceBlast: false,
    isActivePredictiveDialing: false,
    type: '',
  });

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window?.innerWidth <= 991;
      setScreenType(isMobile ? 'Mobile' : 'Laptop');
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const catchErrorMessage = (error) => {
    if (error?.response?.status === 500) {
      setToastAction({
        isVisible: true,
        message: 'Something went wrong.',
        type: 'failed',
      });
    } else {
      setToastAction({
        isVisible: true,
        message: error?.response?.data?.error?.message
          ? error?.response?.data?.error?.message
          : 'Something went wrong.',
        type: 'failed',
      });
    }
  };

  const resetLoadingState = () => {
    setShowModal({ isVisible: false, type: '' });
    setIsSubmitted({ isLoading: false, type: '' });
  };

  useLayoutEffect(() => {
    setListAllVoiceBlast({ isLoading: true, data: [] });
    TelephonyCampaignVoiceBlast()
      .then((response) => {
        // localStorage.setItem('VoiceBlastAll', JSON.stringify(response?.data));
        // const storedData = localStorage.getItem('VoiceBlastAll');
        // const parsedData = JSON.parse(storedData);
        setListAllVoiceBlast({
          data: response?.data,
          isLoading: false,
        });
      })
      .catch(() => {});
    // Fetch All data for PredictiveDialing
    setListAllPredictiveDialing({ isLoading: true, data: [] });
    TelephonyCampaignsPredictiveDialing()
      .then((response) => {
        setListAllPredictiveDialing({
          data: response?.data,
          isLoading: false,
        });
      })
      .catch(() => {});
  }, []);

  // VoiceBlast api
  useEffect(() => {
    setPaginatedVoiceBlastShow({ isLoading: true, data: [] });
    const filterArchived = 0;
    TelephonyCampaignVoiceBlast(
      searchVoiceBlastTerm,
      page,
      filterStatus?.VoiceBlast,
      filterArchived
    )
      .then((response) => {
        setPaginatedVoiceBlastShow({
          data: response?.data,
          meta: response?.meta,
          isLoading: false,
          included: response?.included,
        });
      })
      .catch(() => {
        setPaginatedVoiceBlastShow({ isLoading: false, data: [] });
      });
  }, [searchVoiceBlastTerm, page, refresh, filterStatus?.VoiceBlast]);

  // PredictiveDialing api
  useEffect(() => {
    setPaginatedPredictiveDialingShow({ isLoading: true, data: [] });
    const filterArchived = 0;
    TelephonyCampaignsPredictiveDialing(
      searchPredictiveDialingTerm,
      page,
      filterStatus?.PredictiveDialing,
      filterArchived
    )
      .then((response) => {
        setPaginatedPredictiveDialingShow({
          data: response?.data,
          meta: response?.meta,
          isLoading: false,
          included: response?.included,
        });
      })
      .catch(() => {
        setPaginatedPredictiveDialingShow({ isLoading: false, data: [] });
      });
  }, [searchPredictiveDialingTerm, page, refresh, filterStatus?.PredictiveDialing]);

  // UpcomingCampaigns api
  useEffect(() => {
    setPaginatedUpcomingCampaigns({ isLoading: true, data: [] });
    const filterArchived = 0;
    TelephonyUpcomingCampaigns(
      searchPredictiveDialingTerm || searchVoiceBlastTerm,
      page,
      filterStatus?.PredictiveDialing,
      filterArchived,
      filterKey
    )
      ?.then((response) => {
        setPaginatedUpcomingCampaigns({
          data: response?.data,
          meta: response?.meta,
          isLoading: false,
          included: response?.included,
        });
      })
      .catch(() => {
        setPaginatedUpcomingCampaigns({ isLoading: false, data: [] });
      });
  }, [
    searchPredictiveDialingTerm || searchVoiceBlastTerm,
    page,
    refresh,
    filterStatus?.PredictiveDialing,
    filterKey,
  ]);

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };
  const handleCampaignActivate = () => {
    setIsSubmitted({ isLoading: true, type: 'activate-Modal' });
    const data = {
      type: 'telephony_call_campaign',
      id: showModal?.id,
    };
    CampaignActivate(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Campaign has been activated successfully',
        });
        setRefresh(!refresh);
        setIsSubmitted({ isLoading: false, type: '' });
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleCampaignDeactivate = () => {
    setIsSubmitted({ isLoading: true, type: 'deactivate-Modal' });
    const data = {
      type: 'telephony_call_campaign',
      id: showModal?.id,
    };
    CampaignDeactivate(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Campaign has been deactivated successfully',
        });
        setRefresh(!refresh);
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleArchiveContactList = () => {
    setIsSubmitted({ isLoading: true, type: 'archive-Modal' });
    const data = {
      type: 'telephony_call_campaign',
      id: showModal?.id,
    };
    CampaignArchive(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Campaign has been archived successfully',
        });
        setRefresh(!refresh);
        setIsSubmitted({ isLoading: false, type: '' });
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleCampaignDuplicate = () => {
    setIsSubmitted({ isLoading: true, type: 'duplicate-Modal' });
    const data = {
      type: 'telephony_call_campaign',
      id: showModal?.id,
    };
    CampaignDuplicate(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Campaign has been duplicated successfully',
        });
        setRefresh(!refresh);
        setIsSubmitted({ isLoading: false, type: '' });
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };
  const handleDeleteContactList = () => {
    setIsSubmitted({ isLoading: true, type: 'delete-Modal' });
    const data = {
      type: 'telephony_call_campaign',
      id: showModal?.id,
    };
    DeleteContactList(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Campaign has been deleted successfully',
        });
        setRefresh(!refresh);
        setIsSubmitted({ isLoading: false, type: '' });
      })
      ?.catch((error) => {
        catchErrorMessage(error);
      })
      ?.finally(() => {
        resetLoadingState();
      });
  };

  return (
    <>
      <Layout
        title="Campaigns"
        headerTitle="Campaigns"
        favIcon="/favicon-campaign.ico"
        sideNavIcon="/assets/campaign-logo.svg"
      >
        <div className="voice-blast-wrapper pe-3 pb-3 vh-100">
          <div className="h-100">
            <div className="row h-100">
              <div
                className={`col-lg-3 campaign-main-sidebar d-lg-block h-100 ${
                  screenType === 'Mobile' && !show?.isVisible ? '' : 'd-none'
                }`}
              >
                <Sidebar
                  active="1"
                  setShow={setShow}
                  filterKey={filterKey}
                  setFilterKey={setFilterKey}
                />
              </div>
              <div
                className={`col-md-9 h-100 campaign-main-content ps-md-1 ${
                  screenType === 'Mobile' && !show?.isVisible ? 'd-none ' : ''
                }`}
              >
                {filterKey === 'voice-blast' &&
                  listAllVoiceBlast?.data?.length === 0 &&
                  !listAllVoiceBlast?.isLoading && (
                    <CampaignBanner
                      show={show}
                      filterKey={filterKey}
                      setShow={setShow}
                      onClose={() => setShow({ isVisible: false, type: show?.type })}
                    />
                  )}

                {filterKey === 'voice-blast' && listAllVoiceBlast?.isLoading ? (
                  <div
                    style={{
                      backgroundColor: 'white',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <SpinningLoader />
                  </div>
                ) : null}

                {filterKey === 'voice-blast' && listAllVoiceBlast?.data?.length !== 0 && (
                  <VoiceList
                    showModal={showModal}
                    setShowModal={setShowModal}
                    filterKey={filterKey}
                    searchValue={searchVoiceBlastTerm}
                    setSearchTerm={setSearchVoiceBlastTerm}
                    upcomingCampaignData={paginatedUpcomingCampaigns?.data}
                    upcomingLoader={paginatedUpcomingCampaigns?.isLoading}
                    campaignData={paginatedVoiceBlastShow}
                    handlePaginationFunction={handlePaginationFunction}
                    onClose={() => setShow({ isVisible: false, type: show?.type })}
                    filterStatus={filterStatus}
                    setFilterStatus={setFilterStatus}
                  />
                )}

                {filterKey === 'predictive-dialing' &&
                  listAllPredictiveDialing?.data?.length === 0 &&
                  !listAllPredictiveDialing?.isLoading && (
                    <CampaignBanner
                      show={show}
                      filterKey={filterKey}
                      setShow={setShow}
                      onClose={() => setShow({ isVisible: false, type: show?.type })}
                    />
                  )}

                {filterKey === 'predictive-dialing' && listAllPredictiveDialing?.isLoading ? (
                  <div
                    style={{
                      backgroundColor: 'white',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <SpinningLoader />
                  </div>
                ) : null}

                {filterKey === 'predictive-dialing' &&
                  listAllPredictiveDialing?.data?.length !== 0 && (
                    <VoiceList
                      showModal={showModal}
                      setShowModal={setShowModal}
                      filterKey={filterKey}
                      searchValue={searchPredictiveDialingTerm}
                      setSearchTerm={setSearchPredictiveDialingTerm}
                      campaignData={paginatedPredictiveDialingShow}
                      upcomingCampaignData={paginatedUpcomingCampaigns?.data}
                      upcomingLoader={paginatedUpcomingCampaigns?.isLoading}
                      handlePaginationFunction={handlePaginationFunction}
                      onClose={() => setShow({ isVisible: false, type: show.type })}
                      filterStatus={filterStatus}
                      setFilterStatus={setFilterStatus}
                      setToastAction={setToastAction}
                    />
                  )}
              </div>
            </div>
          </div>
        </div>
        <FirstCampaignModal
          show={
            showModal?.type === 'voice-Modal' &&
            showModal?.isVisible &&
            listAllVoiceBlast?.data?.length === 0 &&
            !listAllVoiceBlast?.isLoading
          }
          onCancel={() => setShowModal({ isVisible: false, type: '' })}
        />
        <ActivateCampaignModal
          title={showModal?.title}
          show={showModal?.type === 'activate-Modal' && showModal?.isVisible}
          onCancel={() => setShowModal({ isVisible: false, type: '' })}
          submitBtn={handleCampaignActivate}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'activate-Modal'}
        />
        <DeactivateCampaignModal
          title={showModal?.title}
          show={showModal?.type === 'deactivate-Modal' && showModal?.isVisible}
          onCancel={() => setShowModal({ isVisible: false, type: '' })}
          submitBtn={handleCampaignDeactivate}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'deactivate-Modal'}
        />
        <DuplicateCampaignModal
          title={showModal?.title}
          show={showModal?.type === 'duplicate-Modal' && showModal?.isVisible}
          onCancel={() => setShowModal({ isVisible: false, type: '' })}
          submitBtn={handleCampaignDuplicate}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'duplicate-Modal'}
        />
        <DeleteCampaignModal
          title={showModal?.title}
          show={showModal?.type === 'delete-Modal' && showModal?.isVisible}
          onCancel={() => setShowModal({ isVisible: false, type: '' })}
          submitBtn={handleDeleteContactList}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'delete-Modal'}
        />
        <ArchiveCampaignModal
          title={showModal?.title}
          show={showModal?.type === 'archive-Modal' && showModal.isVisible}
          onCancel={() => setShowModal({ isVisible: false, type: '' })}
          submitBtn={handleArchiveContactList}
          isSubmitted={isSubmitted?.isLoading && isSubmitted?.type === 'archive-Modal'}
        />

        <AnalysisCampaignModal
          title={showModal?.title}
          type={showModal?.list}
          id={showModal?.id}
          show={showModal?.type === 'Analysis-Modal' && showModal?.isVisible}
          onCancel={() => setShowModal({ isVisible: false, type: '' })}
        />
      </Layout>

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </>
  );
}

export default CampaignsVoiceBlast;
