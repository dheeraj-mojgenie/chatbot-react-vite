/* eslint-disable no-console */
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import Layout from '../../../../../common/layout';
import CommonTopbarHeaderStrip from '../../Common/CommonTopbarHeaderStrip';
import EditTemplatePurchaseInvoiceSidebar from './EditTemplatePurchaseInvoiceSidebar';
import InvoiceTemplatePreview from './InvoiceTemplatePreview';
import EditTemplateHeader from './EditTemplateHeader';
import ToastSuccess from '../../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../../common/components/toast/ToastError';
import { DefaultConfigInvoicesPayments } from '../../../data';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';
import '../../../../../styles/formvalidation.css';
import {
  InvoiceTemplatesListGetByid,
  UpdateInvoiceTemplatesLists,
} from '../../../../../common/api-collection/InvoiceTemplates';

function EditTemplatePurchaseInvoice() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('configure');
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '' });
  const [activeMobilePreview, setActiveMobilePreview] = useState(false);
  const [refreshKey, setRefreshKey] = useState(false);
  const [invoiceData, setInvoiceData] = useState({});

  const handleTemplateSetupUpdate = (updatedData) => {
    const data = {
      type: 'invoice_templates',
      attributes: {
        id,
        name: invoiceData?.name,
        invoice_sequence_id: invoiceData?.invoice_sequence_id,
        invoice_type: invoiceData?.invoice_type,
        invoice_json: updatedData,
        user_id: invoiceData?.user_id,
      },
    };
    UpdateInvoiceTemplatesLists(data, id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully Edit the record',
          type: 'success',
        });
        setRefreshKey(!refreshKey);
      })
      ?.catch((error) => {
        if (error?.response?.status === 500 || error?.response?.status === 404) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Something went wrong!',
          });
        }
      })
      .finally(() => {});
  };

  const validate = (values) => {
    const errors = {};

    if (activeTab === 'configure') {
      if (!values.template_name) {
        errors.template_name = 'template name is required';
      }
      if (!values.beneficiary_bank_account) {
        errors.beneficiary_bank_account = 'beneficiary bank account is required';
      }
      if (!values.invoice_sequence) {
        errors.invoice_sequence = 'invoice sequence is required';
      }
      if (!values.advanced_ledger) {
        errors.advanced_ledger = 'advanced ledger is required';
      }
    }

    if (activeTab === 'customise') {
      if (values.show_header === true) {
        if (!values.header_text) {
          errors.header_text = 'header text is required';
        }
      }
      if (values.show_footer === true) {
        if (!values.footer_text) {
          errors.footer_text = 'footer text is required';
        }
      }
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      template_name: DefaultConfigInvoicesPayments.template_name || '',
      billing_period: DefaultConfigInvoicesPayments.billing_period || 'start',
      beneficiary_bank_account: DefaultConfigInvoicesPayments.beneficiary_bank_account || '',
      invoice_sequence: DefaultConfigInvoicesPayments.invoice_sequence || '',
      advanced_ledger: DefaultConfigInvoicesPayments.advanced_ledger || '',
      invoice_columns: DefaultConfigInvoicesPayments.invoice_columns || [],
      split_gst: DefaultConfigInvoicesPayments.split_gst || false,
      summation_gst: DefaultConfigInvoicesPayments.summation_gst || false,
      gst_exemption: DefaultConfigInvoicesPayments.gst_exemption || false,
      font_family: DefaultConfigInvoicesPayments.font_family || 'Poppins',
      font_size: DefaultConfigInvoicesPayments.font_size || '13',
      show_header: DefaultConfigInvoicesPayments.show_header || '',
      header_text: DefaultConfigInvoicesPayments.header_text || '',
      show_footer: DefaultConfigInvoicesPayments.show_footer || '',
      footer_text: DefaultConfigInvoicesPayments.footer_text || '',
      footer_declaration: DefaultConfigInvoicesPayments.footer_declaration || '',
      header_pattern: DefaultConfigInvoicesPayments.header_pattern || '',
      footer_pattern: DefaultConfigInvoicesPayments.footer_pattern || 3,
    },
    validate,
    onSubmit: (values) => {
      handleTemplateSetupUpdate(values);
    },
  });

  useEffect(() => {
    if (id) {
      InvoiceTemplatesListGetByid(id)?.then((res) => {
        setInvoiceData(res?.data?.attributes);
        const invoiceJson = res?.data?.attributes?.invoice_json;
        formik.setValues({
          template_name: invoiceJson?.template_name || '',
          billing_period: invoiceJson?.billing_period || 'start',
          beneficiary_bank_account: invoiceJson?.beneficiary_bank_account || '',
          invoice_sequence: invoiceJson?.invoice_sequence || '',
          advanced_ledger: invoiceJson?.advanced_ledger || '',
          invoice_columns: invoiceJson?.invoice_columns || [],
          split_gst: invoiceJson?.split_gst || false,
          summation_gst: invoiceJson?.summation_gst || false,
          gst_exemption: invoiceJson?.gst_exemption || false,
          font_family: invoiceJson?.font_family || 'Poppins',
          font_size: invoiceJson?.font_size || '13',
          show_header: invoiceJson?.show_header || '',
          header_text: invoiceJson?.header_text || '',
          show_footer: invoiceJson?.show_footer || '',
          footer_text: invoiceJson?.footer_text || '',
          footer_declaration: invoiceJson?.footer_declaration || '',
          header_pattern: invoiceJson?.header_pattern || '',
          footer_pattern: invoiceJson?.footer_pattern || 3,
        });
      });
    }
  }, [id, refreshKey]);

  return (
    <Layout
      headerTitle="Settings"
      favIcon="/favicon-admin.ico"
      title="Gsoft Admin"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/gsoft-admin/invoice-and-payments"
    >
      <div
        className="p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
        style={{ padding: '16px', paddingTop: '0' }}
      >
        <CommonTopbarHeaderStrip
          url="/gsoft-admin/invoice-and-payments"
          title="Invoices & Payments"
        />
        <div className="invoice-editor-container">
          <EditTemplateHeader
            formik={formik}
            onSubmit={() => formik.handleSubmit()}
            setToastAction={setToastAction}
            setActiveMobilePreview={setActiveMobilePreview}
          />
          <div className="row">
            {activeMobilePreview === false && (
              <EditTemplatePurchaseInvoiceSidebar
                formik={formik}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                setToastAction={setToastAction}
              />
            )}
            <InvoiceTemplatePreview
              activeMobilePreview={activeMobilePreview}
              updateColumn={formik.values?.invoice_columns}
              updateHeaderPattern={formik.values?.header_pattern}
              updateFooterPattern={formik.values?.footer_pattern}
              customInvoiceStyles={{
                font_family: formik.values?.font_family,
                font_size: formik.values?.font_size,
              }}
              setToastAction={setToastAction}
            />
          </div>
        </div>
      </div>

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="smsSendButtonMsg"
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

export default EditTemplatePurchaseInvoice;
