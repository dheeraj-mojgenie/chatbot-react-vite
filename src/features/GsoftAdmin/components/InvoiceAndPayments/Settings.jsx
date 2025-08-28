/* eslint-disable no-console */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { Link } from 'react-router-dom';
import useStore from '../../store';
import SettingsTab from './settings/SettingsTab';
import PaymentInfoModal from './modals/PaymentInfoModal';
import CreateNewSequenceModal from './modals/CreateNewSequenceModal';
import TaxSettingsModal from './settings/TaxSettingsModal';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';
import '../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';
import {
  CreateInvoiceSequences,
  InvoiceSequencesLists,
  InvoiceSettingLists,
  UpdateInvoiceSetting,
} from '../../../../common/api-collection/InvoiceTemplates';

function convertDaysArrayToObject(selectedDays) {
  const allDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const days = Array.isArray(selectedDays) ? selectedDays : [];
  const result = {};
  allDays.forEach((day) => {
    result[day] = days.includes(day);
  });
  return result;
}

function Settings({ setToastAction }) {
  const { settingsTab, setSettingsTab } = useStore();
  const [showModal, setShowModal] = useState({ isVisible: false, type: '' });
  const [refreshKey, setRefreshKey] = useState(false);
  const [invoiceSettingsId, setInvoiceSettingsId] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const [invoiceSequences, setInvoiceSequences] = useState({
    data: [],
    isLoading: true,
  });

  const [invoiceSetting, setInvoiceSetting] = useState({
    data: [],
    isLoading: true,
  });

  useEffect(() => {
    setInvoiceSequences({
      data: [],
      isLoading: true,
    });
    InvoiceSequencesLists()?.then((response) => {
      setInvoiceSequences({
        data: response?.data || [],
        isLoading: false,
      });
    });
  }, [refreshKey]);

  useEffect(() => {
    setInvoiceSetting({
      data: [],
      isLoading: true,
    });
    InvoiceSettingLists()?.then((response) => {
      setInvoiceSetting({
        data: response?.data[0] || [],
        isLoading: false,
      });
      setInvoiceSettingsId(response?.data[0]?.id);
    });
  }, [refreshKey]);

  const handleTnxAddFund = (formik) => {
    const data = {
      type: 'invoice_sequences',
      attributes: {
        prefix: formik?.values?.prefix,
        invoice_sequence: formik?.values?.nextNumber,
        type: formik?.values?.invoiceType,
        is_default: 1,
      },
    };
    CreateInvoiceSequences(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully add sequence data',
        });
        setRefreshKey((pre) => !pre);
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
      .finally(() => {
        formik.setFieldValue('prefix', '');
        formik.setFieldValue('nextNumber', '');
        formik.setFieldValue('invoiceType', 'Purchase');
        setShowModal({ isVisible: false, type: '' });
      });
  };

  const handleUpdateAutoArchiveInvoice = (formik) => {
    setIsUpdating(true);
    const data = {
      type: 'invoice_settings',
      attributes: {
        id: parseInt(invoiceSettingsId, 10),
        auto_archive_is_active: true,
        auto_archive_days: formik?.values?.archiveAfterDays,
      },
    };
    UpdateInvoiceSetting(data, parseInt(invoiceSettingsId, 10))
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully upadte data',
        });
        setRefreshKey((pre) => !pre);
        setIsUpdating(false);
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
      .finally(() => {
        formik.setFieldValue('archiveAfterDays', '');
        setShowModal({ isVisible: false, type: '' });
        setIsUpdating(false);
      });
  };

  const handleUpdateNotificationsAlerts = (formik) => {
    setIsUpdating(true);
    const { highUsageWarnings, systemHealthAndErrors } = formik?.values?.notificationsData ?? {};
    const data = {
      type: 'invoice_settings',
      attributes: {
        id: parseInt(invoiceSettingsId, 10),
        high_usage_warning: highUsageWarnings?.enabled,
        high_usage_threshold: highUsageWarnings?.threshold,
        high_usage_frequency: highUsageWarnings?.frequency,
        alert_invoice_generation_failure: systemHealthAndErrors?.invoiceGenerationFailure,
        alert_payment_processing_errors: systemHealthAndErrors?.paymentProcessingErrors,
        alert_other_errors: systemHealthAndErrors?.otherSystemErrors,
        alert_frequency: systemHealthAndErrors?.frequency,
      },
    };
    UpdateInvoiceSetting(data, parseInt(invoiceSettingsId, 10))
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully upadte notifications data',
        });
        setRefreshKey((pre) => !pre);
        setIsUpdating(false);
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
      .finally(() => {
        formik.setFieldValue('archiveAfterDays', '');
        setShowModal({ isVisible: false, type: '' });
        setIsUpdating(false);
      });
  };

  const handleUpdateMailRemainder = (formik) => {
    setIsUpdating(true);
    const { notificationDays, frequency, time, suspendPlan, daysSelected } =
      formik?.values?.mailRemindersData ?? {};
    function getTrueDays(daysObject) {
      return Object.keys(daysObject).filter((day) => daysObject[day]);
    }

    const data = {
      type: 'invoice_settings',
      attributes: {
        id: parseInt(invoiceSettingsId, 10),
        email_mail_reminder_days_before: notificationDays,
        email_frequency: frequency,
        email_days: getTrueDays(daysSelected),
        email_time: time?.slice(0, 5) || '00:00',
        email_reminder_frequency: suspendPlan,
      },
    };
    UpdateInvoiceSetting(data, parseInt(invoiceSettingsId, 10))
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully upadte mail reminders data',
        });
        setRefreshKey((pre) => !pre);
        setIsUpdating(false);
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
      .finally(() => {
        formik.setFieldValue('archiveAfterDays', '');
        setShowModal({ isVisible: false, type: '' });
        setIsUpdating(false);
      });
  };

  const validate = (values) => {
    const errors = {};
    if (settingsTab === 'invoice-sequence' && !values.prefix) {
      errors.prefix = 'prefix is required';
    }
    if (settingsTab === 'invoice-sequence' && !values.nextNumber) {
      errors.nextNumber = 'next number is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      prefix: '',
      invoiceType: 'Purchase',
      nextNumber: '',
      tenantbytaxId: '',
      archiveAfterDays: 0,
      notificationsData: {},
      mailRemindersData: {
        frequency: 'everytime',
        notificationDays: '0',
        time: '00:00',
        suspendPlan: true,
        daysSelected: {
          Sunday: false,
          Monday: false,
          Tuesday: false,
          Wednesday: false,
          Thursday: false,
          Friday: false,
          Saturday: false,
        },
      },
    },
    validate,
    onSubmit: () => {
      if (settingsTab === 'invoice-sequence') {
        handleTnxAddFund(formik);
      }

      if (settingsTab === 'tax-settings') {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `You have successfully upadte data id ${formik?.values?.tenantbytaxId?.id}`,
        });
      }

      if (settingsTab === 'invoice-payments') {
        handleUpdateAutoArchiveInvoice(formik);
      }

      if (settingsTab === 'notifications') {
        handleUpdateNotificationsAlerts(formik);
      }

      if (settingsTab === 'mail-reminders') {
        handleUpdateMailRemainder(formik);
      }
    },
  });

  useEffect(() => {
    if (invoiceSetting?.data) {
      setInvoiceSettingsId(invoiceSetting?.data?.id);
      const invoiceData = invoiceSetting?.data?.attributes;

      formik.setValues({
        invoiceType: 'Purchase',
        archiveAfterDays: invoiceData?.auto_archive_days ?? 0,
        notificationsData: {
          highUsageWarnings: {
            enabled: invoiceData?.high_usage_warning ?? false,
            threshold: invoiceData?.high_usage_threshold ?? 0,
            frequency: invoiceData?.high_usage_frequency ?? 'everytime',
          },
          // billingAlerts: {
          //   invoiceOverdue: invoiceData?.billing_invoice_overdue ?? true,
          //   pendingPayments: invoiceData?.billing_pending_payments ?? true,
          //   frequency: invoiceData?.billing_alerts_frequency ?? 'Every Time Login',
          // },
          systemHealthAndErrors: {
            invoiceGenerationFailure: invoiceData?.alert_invoice_generation_failure ?? false,
            paymentProcessingErrors: invoiceData?.alert_payment_processing_errors ?? false,
            otherSystemErrors: invoiceData?.alert_other_errors ?? false,
            frequency: invoiceData?.alert_frequency ?? 'everytime',
          },
        },
        mailRemindersData: {
          frequency: invoiceData?.email_frequency ?? 'everytime',
          notificationDays: invoiceData?.email_mail_reminder_days_before ?? 0,
          time: invoiceData?.email_time ?? '00:00',
          suspendPlan: invoiceData?.email_reminder_frequency ?? false,
          daysSelected: convertDaysArrayToObject(invoiceData?.email_days || []),
        },
      });
    }
  }, [invoiceSetting?.data]);

  return (
    <>
      <div className="d-flex flex-sm-row flex-column align-items-sm-center justify-content-sm-between gap-md-0 gap-3">
        <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
          <Link
            to="/gsoft-admin/invoice-and-payments-mobile-sidebar"
            className="boxed-icon d-lg-none"
          >
            <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="back" />
          </Link>
          <span>Settings</span>
        </h4>
      </div>
      <div className="mt-3">
        <SettingsTab
          formik={formik}
          setShowModal={setShowModal}
          settingsTab={settingsTab}
          setSettingsTab={setSettingsTab}
          invoiceSequences={invoiceSequences}
          setToastAction={setToastAction}
          isUpdating={isUpdating}
        />
      </div>
      <PaymentInfoModal />
      <CreateNewSequenceModal
        show={showModal.isVisible && showModal.type === 'sequence-add-fund-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        formik={formik}
      />
      <TaxSettingsModal />
    </>
  );
}

export default Settings;
