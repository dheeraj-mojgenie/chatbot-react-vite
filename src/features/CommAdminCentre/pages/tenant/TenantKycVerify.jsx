import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import KycVerifySubHeader from '../../components/tenant/KycVerifySubHeader';
import KycVerifyContent from '../../components/tenant/KycVerifyContent';
import TenantSubLayout from '../../components/tenant/TenantSubLayout';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';
import CertificateApproveModal from '../../components/tenant/modal/CertificateApproveModal';
import CertificateRejectModal from '../../components/tenant/modal/CertificateRejectModal';
import {
  GetKycSpecifications,
  KycDocumentApprove,
  KycDocumentReject,
  TenantIdByKycDocumentList,
} from '../../../../common/api-collection/TenantAdmin/Tenant';
import useStore from '../../store';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';

function TenantKycVerify() {
  const { id } = useParams();
  const { toastAction, setToastAction } = useStore();
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [kycApprovalLists, setKycApprovalLists] = useState({
    data: [],
    included: [],
    isLoading: false,
  });
  const [kycSpecifications, setKycSpecifications] = useState([]);
  const [refresh, setRefresh] = useState(false);

  function mergeKycDocumentsWithMedia(kycDocuments, mediaData) {
    // Add null/undefined checks
    if (!kycDocuments || !Array.isArray(kycDocuments)) {
      return [];
    }

    if (!mediaData || !Array.isArray(mediaData)) {
      return kycDocuments;
    }

    const mediaMap = new Map();
    mediaData.forEach((media) => {
      mediaMap.set(media.id, media.attributes);
    });

    const mergedData = kycDocuments.map((kycDoc) => {
      const result = {
        type: kycDoc.type,
        id: kycDoc.id,
        attributes: kycDoc.attributes,
        relationships: kycDoc.relationships,
      };
      if (kycDoc.relationships && kycDoc.relationships.media && kycDoc.relationships.media.data) {
        const mediaRelationships = kycDoc.relationships.media.data;
        mediaRelationships.forEach((mediaRef) => {
          if (mediaRef.type === 'media' && mediaMap.has(mediaRef.id)) {
            result.media = mediaMap.get(mediaRef.id);
          }
        });
      }
      return result;
    });
    return mergedData;
  }

  const handleCommonApiCall = async ({
    apiCall,
    data,
    apiId,
    onSuccess = () => {},
    onError = () => {},
    successMessage = 'Action completed successfully',
  }) => {
    try {
      setIsLoading(true);
      await apiCall(data, apiId);
      setToastAction({
        isVisible: true,
        type: 'success',
        message: successMessage,
      });
      setRefresh((prev) => !prev);
      onSuccess();
      setIsModalOpen({ isVisible: false, type: '' });
      setIsLoading(false);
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

  useEffect(() => {
    setKycApprovalLists({
      ...kycApprovalLists,
      isLoading: true,
    });

    TenantIdByKycDocumentList(id)?.then((response) => {
      setKycApprovalLists({
        data: response?.data || [],
        included: response?.included || [],
        isLoading: false,
      });
    });

    GetKycSpecifications()?.then((res) => {
      setKycSpecifications(res?.data || []);
    });
  }, [id, refresh]);

  const handleApproveCertificate = (reason) => {
    setIsLoading(true);
    const data = {
      type: 'telephony_kyc_document_uploads',
      attributes: {
        id: parseInt(isModalOpen?.id, 10),
        reason,
      },
    };
    handleCommonApiCall({
      apiCall: KycDocumentApprove,
      data,
      apiId: parseInt(isModalOpen?.id, 10),
      successMessage: `Plan has been ${
        isModalOpen?.type === 'deactivate-tenant' ? 'deactivated' : 'activated'
      }`,
    });
  };

  const handleRejectCertificate = (reason) => {
    setIsLoading(true);
    const data = {
      type: 'telephony_kyc_document_uploads',
      attributes: {
        id: parseInt(isModalOpen?.id, 10),
        reason,
      },
    };

    handleCommonApiCall({
      apiCall: KycDocumentReject,
      data,
      apiId: parseInt(isModalOpen?.id, 10),
      successMessage: `Plan has been ${
        isModalOpen?.type === 'deactivate-tenant' ? 'deactivated' : 'activated'
      }`,
    });
  };

  return (
    <TenantSubLayout>
      <div className="scroll-custom" style={{ height: 'calc(100vh - 140px)' }}>
        <div>
          <KycVerifySubHeader />
        </div>
        <div className="mt-3">
          <KycVerifyContent
            data={mergeKycDocumentsWithMedia(kycApprovalLists?.data, kycApprovalLists?.included)}
            setIsModalOpen={setIsModalOpen}
            kycSpecifications={kycSpecifications}
            isLoading={kycApprovalLists?.isLoading}
          />
        </div>
      </div>
      <CertificateApproveModal
        isVisible={isModalOpen.isVisible && isModalOpen.type === 'approve-certificate'}
        onClose={() => setIsModalOpen({ isVisible: false, type: '' })}
        isLoading={isLoading}
        actionKey={handleApproveCertificate}
        title={isModalOpen?.fileName}
      />
      <CertificateRejectModal
        isVisible={isModalOpen.isVisible && isModalOpen.type === 'reject-certificate'}
        onClose={() => setIsModalOpen({ isVisible: false, type: '' })}
        isLoading={isLoading}
        actionKey={handleRejectCertificate}
        title={isModalOpen?.fileName}
      />
      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="smsSendButtonMsg"
          onClose={() => {
            setToastAction({ isVisible: false });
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
    </TenantSubLayout>
  );
}

export default TenantKycVerify;
