/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import PaymentInfoModal from './modals/PaymentInfoModal';
import ArchivedInvoice from './publishedInvoices/ArchivedInvoice';
import PublishedInvoice from './publishedInvoices/PublishedInvoice';
import { useBulkSelection } from '../Common/utils';
import FundAddedRecieptOffcanvas from './modals/FundAddedRecieptOffcanvas';
import { PublishInvoiceArchiveAndUnArchive } from '../../../../common/api-collection/PublishedInvoices';

function PublishedInvoices({ setToastAction }) {
  const [showModal, setShowModal] = useState({ isVisible: false, type: '' });
  const [activePage, setActivePage] = useState('published-invoice');
  const { selectedAll, setSelectAll, bulkSelectedIds, handleBulkSelectedIds, resetSelection } =
    useBulkSelection();
  const [searchTermUpdates, setSearchTermUpdates] = useState({
    published: '',
    archived: '',
  });
  const [publishedFilterUpdates, setPublishedFilterUpdates] = useState({
    startDate: '',
    endDate: '',
    type: '',
    mode: '',
    customer: '',
  });

  const [archivedFilterUpdates, setArchivedFilterUpdates] = useState({
    startDate: '',
    endDate: '',
    type: '',
    customer: '',
  });

  const [refreshKey, setRefreshKey] = useState(false);

  const handleArchivedUnarchived = (id, status) => {
    const action = activePage === 'published-invoice' ? 'archived' : 'unarchived';

    const data = {
      type: 'invoice',
      attributes: {
        id: parseInt(id, 10),
        is_archived: status,
      },
    };

    if (id) {
      PublishInvoiceArchiveAndUnArchive(parseInt(id, 10), data)?.then(() => {
        setRefreshKey((pre) => !pre);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `You have successfully ${action} the invoice ${id}`,
        });
      });

      return;
    }

    if (!bulkSelectedIds.length) {
      setToastAction({
        isVisible: true,
        type: 'error',
        message: 'Please select at least one invoice',
      });
      return;
    }
    setToastAction({
      isVisible: true,
      type: 'success',
      message: `You have successfully ${action} the invoice ${bulkSelectedIds}`,
    });

    // Single invoice operation
  };

  const handleDownloadInvoices = (id) => {
    setToastAction({
      isVisible: true,
      type: 'success',
      message: `You have successfully download ${id}`,
    });
  };

  const handleResendInvoices = (id) => {
    if (id) {
      setToastAction({
        isVisible: true,
        type: 'success',
        message: `Invoice ${id} successfully resent`,
      });
      return;
    }
    if (!bulkSelectedIds.length) {
      setToastAction({
        isVisible: true,
        type: 'error',
        message: 'Please select at least one invoice to resend',
      });
      return;
    }
    setToastAction({
      isVisible: true,
      type: 'success',
      message: `Successfully resent ${bulkSelectedIds} invoices`,
    });
  };

  const handleBulkExport = (type) => {
    if (!bulkSelectedIds.length) {
      setToastAction({
        isVisible: true,
        type: 'error',
        message: 'Please select at least one invoice to export',
      });
      return;
    }
    setToastAction({
      isVisible: true,
      type: 'success',
      message: `You have successfully export ${type} ${bulkSelectedIds}`,
    });
  };

  useEffect(() => {
    resetSelection();
  }, [activePage]);

  return (
    <>
      {activePage === 'published-invoice' && (
        <PublishedInvoice
          setShowModal={setShowModal}
          activePage={activePage}
          refreshKey={refreshKey}
          setActivePage={setActivePage}
          selectedAll={selectedAll}
          setSelectAll={setSelectAll}
          bulkSelectedIds={bulkSelectedIds}
          handleBulkSelectedIds={handleBulkSelectedIds}
          searchTermUpdates={searchTermUpdates}
          setSearchTermUpdates={setSearchTermUpdates}
          handleBulkExport={handleBulkExport}
          setFilterUpdates={setPublishedFilterUpdates}
          handleResendInvoices={handleResendInvoices}
          handleArchivedUnarchived={handleArchivedUnarchived}
        />
      )}
      {activePage === 'archived-invoice' && (
        <ArchivedInvoice
          setActivePage={setActivePage}
          activePage={activePage}
          refreshKey={refreshKey}
          searchTermUpdates={searchTermUpdates}
          setSearchTermUpdates={setSearchTermUpdates}
          setFilterUpdates={setArchivedFilterUpdates}
          handleDownloadInvoices={handleDownloadInvoices}
          selectedAll={selectedAll}
          setSelectAll={setSelectAll}
          bulkSelectedIds={bulkSelectedIds}
          handleBulkExport={handleBulkExport}
          handleBulkSelectedIds={handleBulkSelectedIds}
          handleArchivedUnarchived={handleArchivedUnarchived}
        />
      )}
      <PaymentInfoModal
        show={showModal.isVisible && showModal.type === 'view-invoice-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
      />
      <FundAddedRecieptOffcanvas
        show={showModal.isVisible && showModal.type === 'payment-info-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        paymentData={showModal?.paymentData}
      />
    </>
  );
}

export default PublishedInvoices;
