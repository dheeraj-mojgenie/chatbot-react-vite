import React, { memo } from 'react';
import InvoiceSequenceTabContent from './InvoiceSequenceTabContent';
import TaxSettingsTabContent from './TaxSettingsTabContent';
import InvoicePaymentTabContent from './InvoicePaymentTabContent';
import NotificationTabContent from './NotificationTabContent';
import MailAndReminderTabContent from './MailAndReminderTabContent';

const MemoizedInvoiceSequence = memo(InvoiceSequenceTabContent);
const MemoizedTaxSettings = memo(TaxSettingsTabContent);
const MemoizedInvoicePayment = memo(InvoicePaymentTabContent);
const MemoizedNotification = memo(NotificationTabContent);
const MemoizedMailAndReminder = memo(MailAndReminderTabContent);

function SettingsTab({
  settingsTab,
  setSettingsTab,
  setShowModal,
  formik,
  invoiceSequences,
  setToastAction,
  isUpdating,
}) {
  const handleTabClick = (tabKey) => {
    setSettingsTab(tabKey);
  };

  const tabButtons = [
    { id: 'invoice-sequence', name: 'Invoice Sequence' },
    { id: 'tax-settings', name: 'Tax Settings' },
    { id: 'invoice-payments', name: 'Invoice & Payments' },
    { id: 'notifications', name: 'Notifications & Alerts' },
    { id: 'mail-reminders', name: 'Mail & Reminders' },
  ];

  const renderTabContent = () => {
    switch (settingsTab) {
      case 'invoice-sequence':
        return (
          <MemoizedInvoiceSequence
            invoiceSequences={invoiceSequences}
            setShowModal={setShowModal}
          />
        );
      case 'tax-settings':
        return <MemoizedTaxSettings setToastAction={setToastAction} formik={formik} />;
      case 'invoice-payments':
        return <MemoizedInvoicePayment isUpdating={isUpdating} formik={formik} />;
      case 'notifications':
        return <MemoizedNotification isUpdating={isUpdating} formik={formik} />;
      case 'mail-reminders':
        return <MemoizedMailAndReminder isUpdating={isUpdating} formik={formik} />;
      default:
        return (
          <MemoizedInvoiceSequence
            invoiceSequences={invoiceSequences}
            setShowModal={setShowModal}
          />
        );
    }
  };

  return (
    <div>
      <div className="settings-tab-outer">
        <div className="d-flex gap-2 flex-wrap settings-tab">
          {tabButtons.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-button ${settingsTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabClick(tab.id)}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4">{renderTabContent()}</div>
    </div>
  );
}

export default memo(SettingsTab);
