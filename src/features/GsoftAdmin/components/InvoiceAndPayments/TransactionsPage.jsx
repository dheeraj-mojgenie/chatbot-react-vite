/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useBulkSelection } from '../Common/utils';
import Transactions from './transactions/Transactions';
import AdvancedLedger from './transactions/AdvancedLedger';
import AdvLedgerDetails from './transactions/AdvLedgerDetails';
import AdvRemoveLedgerModal from './modals/AdvRemoveLedgerModal';
import TnxReferenceModal from './modals/TnxReferenceModal';
import TnxPaymentInfoModal from './modals/TnxPaymentInfoModal';
import TxnSendInvoiceAgainModal from './transactions/TxnSendInvoiceAgainModal';
import TxnSendRemainderModal from './transactions/TxnSendRemainderModal';
import TnxPaymentLogModal from './modals/TnxPaymentLogModal';
import TnxSendRemainderMailModal from './modals/TnxSendRemainderMailModal';
import AdvAddLedgerModal from './modals/AdvAddLedgerModal';
import TnxAddFundModal from './modals/TnxAddFundModal';
import TnxFundAddedToastModal from './modals/TnxFundAddedToastModal';
import AddFundSuccessModal from './transactions/AddFundSuccessModal';
import AddFundModal from './transactions/AddFundModal';

const TAB_TYPES = {
  ALL: 'all',
  AUTO: 'auto',
  MANUAL: 'manual',
  REMOVED: 'removed',
};

// Helper function to get current month date range
const getCurrentMonthDateRange = () => {
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  // Format dates as YYYY-MM-DD
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return {
    startDate: formatDate(firstDayOfMonth),
    endDate: formatDate(lastDayOfMonth),
  };
};

function TransactionsPage({ setToastAction }) {
  const [showModal, setShowModal] = useState({ isVisible: false, type: '' });
  const [activePage, setActivePage] = useState({ isVisible: true, type: 'transactions' });
  const [activeTab, setActiveTab] = useState(TAB_TYPES.ALL);

  const { selectedAll, setSelectAll, bulkSelectedIds, handleBulkSelectedIds, resetSelection } =
    useBulkSelection();
  const [searchTermUpdates, setSearchTermUpdates] = useState({
    transactions: '',
    advancedledger: '',
  });

  const [transactionFilter, setTransactionFilter] = useState({
    startDate: getCurrentMonthDateRange().startDate,
    endDate: getCurrentMonthDateRange().endDate,
    type: '',
    status: '',
    customer: '',
  });

  const [advancedLedgerFilter, setAdvancedLedgerFilter] = useState({
    startDate: '',
    endDate: '',
    auto: '',
    customer: '',
  });

  const handleBulkExport = (type) => {
    if (type === 'all' && !bulkSelectedIds.length) {
      setToastAction({
        isVisible: true,
        type: 'success',
        message: `You have successfully export ${type} ${bulkSelectedIds}`,
      });
      return;
    }
    if (!bulkSelectedIds.length) {
      setToastAction({
        isVisible: true,
        type: 'success',
        message: `You have successfully export all ${type}`,
      });
      return;
    }
    setToastAction({
      isVisible: true,
      type: 'success',
      message: `You have successfully export ${type} ${bulkSelectedIds}`,
    });
  };

  const handleRemoveLedgerEntry = (id) => {
    setToastAction({
      isVisible: true,
      type: 'success',
      message: `You have successfully removed Entry ${id}`,
    });
    setShowModal({ isVisible: false, type: '' });
  };

  const handleSendInvoiceAgain = () => {
    setToastAction({
      isVisible: true,
      type: 'success',
      message: 'You have successfully Send  Remainder',
    });
    setShowModal({ isVisible: false, type: '' });
  };

  const handleAdvAddLedgerEntry = (formik) => {
    setToastAction({
      isVisible: true,
      type: 'success',
      message: 'You have successfully add ledger entry',
    });
    const ledgerData = {
      entryDate: formik?.values?.entryDate,
      reference: formik?.values?.reference,
      description: formik?.values?.description,
      tenantId: formik?.values?.tenantId,
      entryType: formik?.values?.entryType,
      amount: formik?.values?.amount,
      uploadedLedgerFiles: formik?.values?.uploadedLedgerFiles,
    };
    const resetLedgerData = () => {
      formik.setFieldValue('entryDate', '');
      formik.setFieldValue('reference', '');
      formik.setFieldValue('description', '');
      formik.setFieldValue('tenantId', '');
      formik.setFieldValue('entryType', 'debit');
      formik.setFieldValue('amount', '');
      formik.setFieldValue('uploadedLedgerFiles', null);
    };
    setShowModal({ isVisible: false, type: '' });
    resetLedgerData();
  };

  const handleTnxAddFund = (formik) => {
    setToastAction({
      isVisible: true,
      type: 'success',
      message: 'You have successfully add fund',
    });
    const ledgerData = {
      customerId: formik?.values?.customerId,
      amountDemanded: formik?.values?.amountDemanded,
      amountReceived: formik?.values?.amountReceived,
      taxAmount: formik?.values?.taxAmount,
      amountReceivedOn: formik?.values?.amountReceivedOn,
      amountUpdatedOn: formik?.values?.amountUpdatedOn,
      uploadedFundFiles: formik?.values?.uploadedFundFiles,
    };
    const resetLedgerData = () => {
      formik.setFieldValue('customerId', '');
      formik.setFieldValue('amountDemanded', '');
      formik.setFieldValue('amountReceived', '');
      formik.setFieldValue('taxAmount', '');
      formik.setFieldValue('amountReceivedOn', '');
      formik.setFieldValue('amountUpdatedOn', '');
      formik.setFieldValue('uploadedFundFiles', null);
    };
    setShowModal({ isVisible: false, type: '' });
    resetLedgerData();
  };

  // Function to reset transaction filter to current month
  const resetTransactionFilterToCurrentMonth = () => {
    const currentMonthRange = getCurrentMonthDateRange();
    setTransactionFilter((prev) => ({
      ...prev,
      startDate: currentMonthRange.startDate,
      endDate: currentMonthRange.endDate,
    }));
  };

  const validate = (values) => {
    const errors = {};
    if (activePage.isVisible && activePage.type === 'transactions') {
      if (!values.customerId) {
        errors.customerId = 'customer id is required';
      }
      if (!values.amountDemanded) {
        errors.amountDemanded = 'amount demanded is required';
      }
      if (!values.amountReceived) {
        errors.amountReceived = 'amount received is required';
      }
      if (!values.taxAmount) {
        errors.taxAmount = 'tax amount is required';
      }
      if (!values.amountReceivedOn) {
        errors.amountReceivedOn = 'amount received on is required';
      }
      if (!values.amountUpdatedOn) {
        errors.amountUpdatedOn = 'amount updatedOn is required';
      }
      if (!values.uploadedFundFiles && values.uploadedFundFiles === null) {
        errors.uploadedFundFiles = 'uploaded files is required';
      }
    }

    if (activePage.isVisible && activePage.type === 'advanced-ledger') {
      if (!values.entryDate) {
        errors.entryDate = 'entry date is required';
      }
      if (!values.reference) {
        errors.reference = 'reference is required';
      }
      if (!values.description) {
        errors.description = 'description is required';
      }
      if (!values.tenantId) {
        errors.tenantId = 'tenantId is required';
      }
      if (!values.amount) {
        errors.amount = 'amount is required';
      }
      if (!values.uploadedLedgerFiles) {
        errors.uploadedLedgerFiles = 'uploaded files is required';
      }
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      entryDate: '',
      reference: '',
      description: '',
      tenantId: '',
      entryType: 'debit',
      amount: '',
      uploadedLedgerFiles: null,
      customerId: '',
      amountDemanded: '',
      amountReceived: '',
      taxAmount: '',
      amountReceivedOn: '',
      amountUpdatedOn: '',
      uploadedFundFiles: null,
    },
    validate,
    onSubmit: () => {
      if (activePage.isVisible && activePage.type === 'transactions') {
        handleTnxAddFund(formik);
      }

      if (activePage.isVisible && activePage.type === 'advanced-ledger') {
        setShowModal({
          isVisible: true,
          type: 'tnx-add-toast-modal',
        });
      }
    },
  });

  useEffect(() => {
    resetSelection();
  }, [activePage]);

  return (
    <>
      {activePage.isVisible && activePage.type === 'transactions' && (
        <Transactions
          setActivePage={setActivePage}
          setShowModal={setShowModal}
          selectedAll={selectedAll}
          setSelectAll={setSelectAll}
          bulkSelectedIds={bulkSelectedIds}
          handleBulkSelectedIds={handleBulkSelectedIds}
          searchTerm={searchTermUpdates}
          setSearchTerm={setSearchTermUpdates}
          setFilterUpdates={setTransactionFilter}
          handleBulkExport={handleBulkExport}
          resetFilterToCurrentMonth={resetTransactionFilterToCurrentMonth}
        />
      )}
      {activePage.isVisible && activePage.type === 'advanced-ledger' && (
        <AdvancedLedger
          setActivePage={setActivePage}
          setToastAction={setToastAction}
          searchTerm={searchTermUpdates}
          setSearchTerm={setSearchTermUpdates}
          setFilterUpdates={setAdvancedLedgerFilter}
          handleBulkExport={handleBulkExport}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setShowModal={setShowModal}
          resetFilterToCurrentMonth={resetTransactionFilterToCurrentMonth}
        />
      )}
      {activePage.isVisible && activePage.type === 'adv-ledger-details' && (
        <AdvLedgerDetails
          ll="adv-ledger-details"
          setActivePage={setActivePage}
          setToastAction={setToastAction}
          entriesData={activePage?.entriesData}
          handleBulkExport={handleBulkExport}
        />
      )}

      <AddFundModal
        show={showModal.isVisible && showModal.type === 'sequence-add-fund-modal'}
        setShowModal={setShowModal}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
      />
      <AddFundSuccessModal
        show={showModal.isVisible && showModal.type === 'add-fund-success-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
      />
      <AdvRemoveLedgerModal
        show={showModal.isVisible && showModal.type === 'adv-remove-ledger-modal'}
        entriesData={showModal?.entriesData}
        onSubmit={handleRemoveLedgerEntry}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
      />
      <TnxReferenceModal
        show={showModal.isVisible && showModal.type === 'tnx-reference-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        transactionData={showModal?.transactionData}
        setActivePage={setActivePage}
      />
      <TnxPaymentInfoModal
        show={showModal.isVisible && showModal.type === 'tnx-payment-info-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        paymentDetails={showModal?.paymentDetails}
      />
      <TxnSendInvoiceAgainModal
        show={showModal.isVisible && showModal.type === 'tnx-send-invoice-again-modal'}
        setShowModal={setShowModal}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        invoiceDetails={showModal?.invoiceDetails}
      />
      <TxnSendRemainderModal
        show={showModal.isVisible && showModal.type === 'txn-send-remainder-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        onSubmit={handleSendInvoiceAgain}
      />
      <TnxPaymentLogModal
        show={showModal.isVisible && showModal.type === 'tnx-payment-log-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        paymentDetails={showModal?.paymentDetails}
      />
      <TnxSendRemainderMailModal
        show={showModal.isVisible && showModal.type === 'tnx-send-remainder-mail-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        setShowModal={setShowModal}
      />
      <AdvAddLedgerModal
        show={showModal.isVisible && showModal.type === 'adv-add-ledger-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        formik={formik}
      />
      <TnxAddFundModal
        show={showModal.isVisible && showModal.type === 'tnx-add-fund-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        formik={formik}
      />
      <TnxFundAddedToastModal
        show={showModal.isVisible && showModal.type === 'tnx-add-toast-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        onSubmit={() => handleAdvAddLedgerEntry(formik)}
      />
    </>
  );
}

export default TransactionsPage;
