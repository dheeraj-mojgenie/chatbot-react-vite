import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MenuData } from '../data';
import Layout from '../../../common/layout';
import useStore from '../store';
import ToastError from '../../../common/components/toast/ToastError';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import InvoiceAndPaymentsLayout from '../components/InvoiceAndPayments/InvoiceAndPaymentsLayout';
import InvoiceTemplates from '../components/InvoiceAndPayments/invoiceTemplates/InvoiceTemplates';
import PublishedInvoices from '../components/InvoiceAndPayments/PublishedInvoices';
import TransactionsPage from '../components/InvoiceAndPayments/TransactionsPage';
import Coupons from '../components/InvoiceAndPayments/accounts/Coupons';
import Settings from '../components/InvoiceAndPayments/Settings';
import '../../../styles/formvalidation.css';

function InvoiceAndPayments() {
  const { managementDetails, setManagementDetails, toastAction, setToastAction } = useStore();
  const location = useLocation();

  const updateState = (hash, list) => {
    let selectedItem = list.find((item) => item.href.endsWith(hash));
    let selectedSubItem = null;

    if (!selectedItem) {
      list.forEach((item) => {
        if (item.submenu) {
          const subItem = item.submenu.find((sub) => sub.href.endsWith(hash));
          if (subItem) {
            selectedItem = item;
            selectedSubItem = subItem;
          }
        }
      });
    }

    setManagementDetails({
      active: selectedItem ? selectedItem.name : '',
      subPage: selectedSubItem ? selectedSubItem.name : '',
      activeLocation: hash || '',
    });
  };

  useEffect(() => {
    updateState(location.hash, MenuData);
  }, [location.hash]);
  return (
    <Layout
      headerTitle="Settings"
      favIcon="/favicon-admin.ico"
      title="Gsoft Admin"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/gsoft-admin/invoice-and-payments"
    >
      <InvoiceAndPaymentsLayout
        active={managementDetails?.active}
        subPage={managementDetails?.subPage}
      >
        {managementDetails?.activeLocation === '' && (
          <InvoiceTemplates setToastAction={setToastAction} />
        )}
        {managementDetails?.activeLocation === '#published-invoices' && (
          <PublishedInvoices setToastAction={setToastAction} />
        )}
        {managementDetails?.activeLocation === '#transactions' && (
          <TransactionsPage setToastAction={setToastAction} />
        )}

        {managementDetails?.activeLocation === '#coupons' && (
          <Coupons setToastAction={setToastAction} />
        )}
        {managementDetails?.activeLocation === '#settings' && (
          <Settings setToastAction={setToastAction} />
        )}
        {/* {managementDetails?.activeLocation === '#chart-of-accounts' && (
          <ChartOfAccounts setToastAction={setToastAction} />
        )}
        {managementDetails?.activeLocation === '#billing-details' && (
          <BillingDetails setToastAction={setToastAction} />
        )} */}
        {/* {managementDetails?.activeLocation === '#audit-log' && (
          <AuditLog setToastAction={setToastAction} />
        )} */}
      </InvoiceAndPaymentsLayout>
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
    </Layout>
  );
}

export default InvoiceAndPayments;
