import React, { useState, useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import TenantSubLayout from '../../components/tenant/TenantSubLayout';
import KycCertificate from '../../components/tenant/KycCertificate';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';
import CertificateApproveModal from '../../components/tenant/modal/CertificateApproveModal';
import CertificateRejectModal from '../../components/tenant/modal/CertificateRejectModal';
import {
  KycDocumentApprove,
  KycDocumentReject,
} from '../../../../common/api-collection/TenantAdmin/Tenant';
import useStore from '../../store';

function TenantKycCertificate() {
  const { id } = useParams();
  const { docUrl, kycStatus } = useStore();

  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [certificateStatus, setCertificateStatus] = useState('pending');

  // Memoized style object to prevent re-creation on every render
  const containerStyle = useMemo(
    () => ({
      height: 'calc(100vh - 140px)',
    }),
    []
  );

  // Memoized close modal function
  const closeModal = useCallback(() => {
    setIsModalOpen({ isVisible: false, type: '' });
  }, []);

  // Direct approve handler
  const handleApproveCertificate = useCallback(
    async (reason) => {
      if (!id) return;
      const data = {
        type: 'telephony_kyc_document_uploads',
        attributes: { id, reason },
      };
      setIsLoading(true);
      const result = await KycDocumentApprove(data, id);
      if (result && !result.error) {
        setCertificateStatus('verified');
      }
      setIsLoading(false);
      setIsModalOpen({ isVisible: false, type: '' });
    },
    [id]
  );

  // Direct reject handler
  const handleRejectCertificate = useCallback(
    async (reason) => {
      if (!id) return;
      const data = {
        type: 'telephony_kyc_document_uploads',
        attributes: { id, reason },
      };
      setIsLoading(true);
      const result = await KycDocumentReject(data, id);
      if (result && !result.error) {
        setCertificateStatus('rejected');
      }
      setIsLoading(false);
      setIsModalOpen({ isVisible: false, type: '' });
    },
    [id]
  );

  // Memoized modal visibility checks
  const isApproveModalVisible = useMemo(
    () => isModalOpen.isVisible && isModalOpen.type === 'approve-certificate',
    [isModalOpen.isVisible, isModalOpen.type]
  );

  const isRejectModalVisible = useMemo(
    () => isModalOpen.isVisible && isModalOpen.type === 'reject-certificate',
    [isModalOpen.isVisible, isModalOpen.type]
  );

  return (
    <TenantSubLayout>
      <div className="bg-white p-4 shadow-1 rounded scroll-custom" style={containerStyle}>
        <KycCertificate
          setIsModalOpen={setIsModalOpen}
          // status={certificateStatus}
          docUrl={docUrl}
          status={kycStatus}
        />
      </div>

      <CertificateApproveModal
        isVisible={isApproveModalVisible}
        onClose={closeModal}
        isLoading={isLoading}
        actionKey={handleApproveCertificate}
        title={isModalOpen?.fileName}
      />

      <CertificateRejectModal
        isVisible={isRejectModalVisible}
        onClose={closeModal}
        isLoading={isLoading}
        actionKey={handleRejectCertificate}
        title={isModalOpen?.fileName}
      />
    </TenantSubLayout>
  );
}

export default TenantKycCertificate;
