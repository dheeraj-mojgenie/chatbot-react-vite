import React from 'react';
import EntryTabContent from './EntryTabContent';

function AdvancedLedgerTab({
  activeTab,
  setActiveTab,
  setActivePage,
  setShowModal,
  data,
  isLoading,
}) {
  const handleTabChange = (tabType) => {
    setActiveTab(tabType);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'all':
        return (
          <EntryTabContent
            type="all"
            setActivePage={setActivePage}
            setShowModal={setShowModal}
            data={data}
            isLoading={isLoading}
          />
        );
      case 'auto':
        return (
          <EntryTabContent
            type="auto"
            setActivePage={setActivePage}
            setShowModal={setShowModal}
            data={data}
            isLoading={isLoading}
          />
        );
      case 'manual':
        return (
          <EntryTabContent
            type="manual"
            setActivePage={setActivePage}
            setShowModal={setShowModal}
            data={data}
            isLoading={isLoading}
          />
        );
      case 'removed':
        return (
          <EntryTabContent
            type="removed"
            setActivePage={setActivePage}
            setShowModal={setShowModal}
            data={data}
            isLoading={isLoading}
          />
        );
      default:
        return (
          <EntryTabContent
            type="all"
            setActivePage={setActivePage}
            setShowModal={setShowModal}
            data={data}
            isLoading={isLoading}
          />
        );
    }
  };

  return (
    <div>
      <div className="d-flex align-items-center gap-2">
        <button
          type="button"
          className={`tab-button ${activeTab === 'all' && 'active'}`}
          onClick={() => handleTabChange('all')}
        >
          All Entries
        </button>
        {/* <button
          type="button"
          className={`tab-button ${activeTab === 'auto' && 'active'}`}
          onClick={() => handleTabChange('auto')}
        >
          Auto Generated Entries
        </button> */}
        <button
          type="button"
          className={`tab-button ${activeTab === 'manual' && 'active'}`}
          onClick={() => handleTabChange('manual')}
        >
          Manual Entries
        </button>
        <button
          type="button"
          className={`tab-button ${activeTab === 'removed' && 'active'}`}
          onClick={() => handleTabChange('removed')}
        >
          Removed Entries
        </button>
      </div>
      <div className="mt-3">{renderTabContent()}</div>
    </div>
  );
}

export default AdvancedLedgerTab;
