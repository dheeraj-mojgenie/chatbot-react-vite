import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../../../../common/layout';
import {
  ActivateCampaignModal,
  ArchiveCampaignModal,
  DeactivateCampaignModal,
  DeleteCampaignModal,
  DuplicateCampaignModal,
} from '../Components/CamaignModals';
import CampaignDetailHeader from '../Components/campaign-detail/CampaignDetailHeader';
import CampaignDetailTopLeft from '../Components/campaign-detail/CampaignDetailTopLeft';
import CampaignDetailTopRight from '../Components/campaign-detail/CampaignDetailTopRignt';
import CampaignDetailBottom from '../Components/campaign-detail/CampaignDetailBottom';
// import CampaignValidity from '../Components/campaign-detail/CampaignValidity';
import {
  CampaignActivate,
  CampaignArchive,
  CampaignDeactivate,
  CampaignDuplicate,
  DeleteContactList,
} from '../../../../common/api-collection/Telephony/Campaign';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';

function CampaignDetails() {
  const [showModal, setShowModal] = useState({ isVisible: false, type: '' });

  const [isSubmitted, setIsSubmitted] = useState({ isLoading: false, type: '' });
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [refresh, setRefresh] = useState(false);

  const params = useParams();

  const cardStyle = {
    boxShadow: '0px 1px 5px 0px rgba(0, 0, 0, 0.41)',
  };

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
    <Layout
      title="Campaigns"
      headerTitle="Campaigns"
      favIcon="/favicon-campaign.ico"
      sideNavIcon="/assets/campaign-logo.svg"
    >
      <div className="voice-blast-wrapper pe-3 pb-3 vh-100">
        <div className="h-100">
          <div className="px-1 h-100">
            <CampaignDetailHeader setShowModal={setShowModal} id={params?.id} type={params?.type} />
            <div className="p-3 bg-white rounded scroll-custom main-scroll-wrapper">
              <div className="row">
                <div className="col-lg-5 mb-3">
                  <div className="p-3 p-sm-4 rounded h-100" style={cardStyle}>
                    <CampaignDetailTopLeft />
                  </div>
                </div>
                <div className="col-lg-7 mb-3">
                  <div className="p-3 p-sm-4 rounded h-100" style={cardStyle}>
                    <CampaignDetailTopRight id={params?.id} type={params?.type} />
                  </div>
                </div>
                {/* <div className="col-lg-12 mb-3">
                  <div className="p-4 rounded" style={cardStyle}>
                    <CampaignValidity />
                  </div>
                </div> */}
                <div className="col-lg-12">
                  <div className="p-4 rounded" style={cardStyle}>
                    <CampaignDetailBottom setToastAction={setToastAction} campainId={params?.id} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
    </Layout>
  );
}

export default CampaignDetails;
