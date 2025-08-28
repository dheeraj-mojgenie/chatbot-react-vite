/* eslint-disable react/jsx-curly-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useState, useEffect } from 'react';
import RadioButtonCircleUnchecked from '../../Common/RadioButtonCircleUnchecked';
import CheckboxSlider from '../../../../../common/components/forms/CheckboxSlider';

const DEFAULT_DATA = {
  highUsageWarnings: {
    enabled: false,
    threshold: 0,
    frequency: 'everytime',
  },
  // billingAlerts: {
  //   invoiceOverdue: false,
  //   pendingPayments: false,
  //   frequency: 'everytime',
  // },
  systemHealthAndErrors: {
    invoiceGenerationFailure: false,
    paymentProcessingErrors: false,
    otherSystemErrors: false,
    frequency: 'everytime',
  },
};

function NotificationTabContent({ isUpdating, formik }) {
  const [notificationSettings, setNotificationSettings] = useState(DEFAULT_DATA);

  useEffect(() => {
    const existingData = formik.values.notificationsData;
    if (existingData) {
      setNotificationSettings(existingData);
    }
  }, [formik.values.notificationsData]);

  const handleToggle = (section, key) => {
    const updatedSettings = {
      ...notificationSettings,
      [section]: {
        ...notificationSettings[section],
        [key]: !notificationSettings[section][key],
      },
    };
    setNotificationSettings(updatedSettings);
    formik.setFieldValue('notificationsData', updatedSettings);
  };

  const handleInputChange = (section, key, value) => {
    const updatedSettings = {
      ...notificationSettings,
      [section]: {
        ...notificationSettings[section],
        [key]: value,
      },
    };
    setNotificationSettings(updatedSettings);
    formik.setFieldValue('notificationsData', updatedSettings);
  };

  const handleFrequencyChange = (section, value) => {
    const updatedSettings = {
      ...notificationSettings,
      [section]: {
        ...notificationSettings[section],
        frequency: value,
      },
    };
    setNotificationSettings(updatedSettings);
    formik.setFieldValue('notificationsData', updatedSettings);
  };

  const handleSave = () => {
    formik.handleSubmit();
  };

  const handleCancel = () => {
    setNotificationSettings(DEFAULT_DATA);
    formik.setFieldValue('notificationsData', DEFAULT_DATA);
  };

  return (
    <div>
      <h4 className="fs-14px fw-500 mb-3">Notifications & Alerts</h4>

      {/* High Usage Warnings */}
      <div className="mb-3 rounded p-4 shadow-1 border">
        <h4 className="fs-14px fw-500 mb-4">High-Usage Warnings</h4>
        <div className="row">
          <div className="col-sm-6 mb-3">
            <p className="fs-13px m-0">Notifications for accounts exceeding usage thresholds.</p>
          </div>
          <div className="col-sm-6 mb-3">
            <CheckboxSlider
              checked={notificationSettings.highUsageWarnings.enabled}
              onClick={() => handleToggle('highUsageWarnings', 'enabled')}
            />
          </div>
        </div>
        <div className="row align-items-lg-center">
          <div className="col-sm-6 mb-3">
            <p className="fs-13px m-0">Threshold</p>
          </div>
          <div className="col-sm-6 mb-3">
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <input
                type="number"
                className="form-control bg-white"
                value={notificationSettings.highUsageWarnings.threshold}
                onChange={(e) =>
                  handleInputChange('highUsageWarnings', 'threshold', parseInt(e.target.value, 10))
                }
                style={{ width: '100px' }}
              />
              <p className="m-0 fs-13px">% of Available.</p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-6 mb-sm-0 mb-3">
            <p className="fs-13px m-0">Frequency</p>
          </div>
          <div className="col-sm-6">
            <div className="d-flex align-items-center gap-3 flex-wrap">
              {['everytime', 'daily'].map((item) => (
                <RadioButtonCircleUnchecked
                  key={item}
                  name="frequency"
                  id={`highUsage-${item}`}
                  title={item}
                  checked={notificationSettings.highUsageWarnings.frequency === item}
                  onChange={() => handleFrequencyChange('highUsageWarnings', item)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Billing Alerts */}
      {/* <div className="border shadow-1 rounded p-4 mb-3">
        <h4 className="fs-14px fw-500 mb-4">Billing Alerts</h4>
        {[
          { label: 'Invoice Overdue', key: 'invoiceOverdue', id: 2 },
          { label: 'Pending Payments', key: 'pendingPayments', id: 3 },
        ].map((item) => (
          <div className="row" key={item.id}>
            <div className="col-sm-6 mb-3">
              <p className="fs-13px m-0">{item.label}</p>
            </div>
            <div className="col-sm-6 mb-3">
              <CheckboxSlider
                checked={notificationSettings.billingAlerts[item.key]}
                onClick={() => handleToggle('billingAlerts', item.key)}
              />
            </div>
          </div>
        ))}
        <div className="row">
          <div className="col-sm-6 mb-lg-0 mb-3">
            <p className="fs-13px m-0">Frequency</p>
          </div>
          <div className="col-sm-6">
            <div className="d-flex align-items-center gap-3 flex-wrap">
              {['Every Time Login', 'Daily'].map((item) => (
                <RadioButtonCircleUnchecked
                  key={item}
                  name="frequency-1"
                  id={`billing-${item}`}
                  title={item}
                  checked={notificationSettings.billingAlerts.frequency === item}
                  onChange={() => handleFrequencyChange('billingAlerts', item)}
                />
              ))}
            </div>
          </div>
        </div>
      </div> */}

      {/* System Health & Errors */}
      <div className="border shadow-1 rounded p-4 mb-4">
        <h4 className="fs-14px fw-500 mb-4">System Health & Error Notifications</h4>
        {[
          { label: 'Invoice Generation Failure', key: 'invoiceGenerationFailure', id: 4 },
          { label: 'Payment Processing Errors', key: 'paymentProcessingErrors', id: 5 },
          { label: 'Other System Errors', key: 'otherSystemErrors', id: 6 },
        ].map((item) => (
          <div className="row" key={item.id}>
            <div className="col-sm-6 mb-3">
              <p className="fs-13px m-0">{item.label}</p>
            </div>
            <div className="col-sm-6 mb-3">
              <CheckboxSlider
                checked={notificationSettings.systemHealthAndErrors[item.key]}
                onClick={() => handleToggle('systemHealthAndErrors', item.key)}
              />
            </div>
          </div>
        ))}
        <div className="row">
          <div className="col-sm-6 mb-sm-0 mb-3">
            <p className="fs-13px m-0">Frequency</p>
          </div>
          <div className="col-sm-6">
            <div className="d-flex align-items-center gap-3">
              {['everytime', 'daily'].map((item) => (
                <RadioButtonCircleUnchecked
                  key={item}
                  name="frequency-2"
                  id={`system-${item}`}
                  title={item}
                  checked={notificationSettings.systemHealthAndErrors.frequency === item}
                  onChange={() => handleFrequencyChange('systemHealthAndErrors', item)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="d-flex gap-3">
        <button type="button" className="button__black" disabled={isUpdating} onClick={handleSave}>
          {isUpdating ? 'Saving...' : 'Save'}
        </button>
        <button type="button" className="button__white" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default NotificationTabContent;
