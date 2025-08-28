import React, { useState } from 'react';
import DidAllNumberTabContent from '../../components/channels/did-number/DidAllNumberTabContent';
import DidViewByCatagoryTabContent from '../../components/channels/did-number/DidViewByCatagoryTabContent';
import TenantDeleteModal from '../../components/tenant/modal/TenantDeleteModal';
import ChannelDidNumberHeader from '../../components/channels/did-number/ChannelDidNumberHeader';

function ChannelDidNumber() {
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: ' ' });
  const [activeTab, setActiveTab] = useState('allNumbers');
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
  });

  const handleDeleteTenant = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsModalOpen({ isVisible: false, type: '' });
    }, 2000);
  };

  return (
    <div>
      <ChannelDidNumberHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      <div className="mt-3">
        {activeTab === 'allNumbers' && <DidAllNumberTabContent setIsModalOpen={setIsModalOpen} />}
        {activeTab === 'viewByCategory' && (
          <DidViewByCatagoryTabContent setIsModalOpen={setIsModalOpen} />
        )}
      </div>

      <TenantDeleteModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'delete-channel'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        isLoading={isLoading}
        actionKey={handleDeleteTenant}
        title={isModalOpen?.title}
      />
    </div>
  );
}

export default ChannelDidNumber;
