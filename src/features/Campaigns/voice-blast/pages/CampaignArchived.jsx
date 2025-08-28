import React, { useEffect, useState } from 'react';
import Layout from '../../../../common/layout';
import SidebarArchived from '../Components/SidebarArchived';
import ArchivedCampaignList from '../Components/ArchivedCampaignList';
import {
  TelephonyCampaignVoiceBlast,
  TelephonyCampaignsPredictiveDialing,
  CampaignUnarchive,
} from '../../../../common/api-collection/Telephony/Campaign';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';

function CampaignArchived() {
  const [predictiveListTerm, setPredictiveListTerm] = useState('');
  const [voiceBlastListTerm, setVoiceBlastListTerm] = useState('');
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(false);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });

  const [paginatedVoiceBlastShow, setPaginatedVoiceBlastShow] = useState({
    data: [],
    included: {},
    meta: {},
    isLoading: false,
  });

  const [paginatedPredictiveDialingShow, setPaginatedPredictiveDialingShow] = useState({
    data: [],
    included: {},
    meta: {},
    isLoading: false,
  });

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    setPaginatedVoiceBlastShow({ isLoading: true, data: [] });
    const filterStatus = null;
    const filterArchived = 1;
    const filterNature = 'voice-blast';

    TelephonyCampaignVoiceBlast(
      voiceBlastListTerm,
      page,
      filterStatus,
      filterArchived,
      filterNature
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
  }, [voiceBlastListTerm, page, refresh]);

  useEffect(() => {
    setPaginatedPredictiveDialingShow({ isLoading: true, data: [] });
    const filterStatus = null;
    const filterArchived = 1;
    const filterNature = 'predictive-dialing';
    TelephonyCampaignsPredictiveDialing(
      predictiveListTerm,
      page,
      filterStatus,
      filterArchived,
      filterNature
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
  }, [predictiveListTerm, page, refresh]);

  const handleCampaignUnarchive = (id) => {
    const data = {
      type: 'telephony_call_campaign',
      id,
    };
    CampaignUnarchive(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Unarchive generated.',
        });
        setRefresh(!refresh);
      })
      ?.catch((error) => {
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
      })
      ?.finally(() => {});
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
              <div className="col-lg-3 campaign-main-sidebar h-100">
                <SidebarArchived active="1b" />
              </div>
              <div className="col-lg-9 campaign-main-content ps-md-1 h-100">
                <ArchivedCampaignList
                  voiceBlast={paginatedVoiceBlastShow}
                  predictiveDialing={paginatedPredictiveDialingShow}
                  voiceBlastListTerm={voiceBlastListTerm}
                  setVoiceBlastListTerm={setVoiceBlastListTerm}
                  predictiveListTerm={predictiveListTerm}
                  setPredictiveListTerm={setPredictiveListTerm}
                  handleCampaignUnarchive={handleCampaignUnarchive}
                  handlePaginationFunction={handlePaginationFunction}
                />
              </div>
            </div>
          </div>
        </div>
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

export default CampaignArchived;
