import React from 'react';
import ConfigureTabContent from './ConfigureTabContent';
import AdditionalTabContent from './AdditionalTabContent';
import CustomiseTabContent from './CustomiseTabContent';

function EditTemplatePurchaseInvoiceSidebar({ formik, activeTab, setActiveTab, setToastAction }) {
  const tabOrder = ['configure', 'additional_setup', 'customise'];

  const isForwardNavigation = (currentTab, targetTab) => {
    const currentIndex = tabOrder.indexOf(currentTab);
    const targetIndex = tabOrder.indexOf(targetTab);
    return targetIndex > currentIndex;
  };

  const isBackwardNavigation = (currentTab, targetTab) => {
    const currentIndex = tabOrder.indexOf(currentTab);
    const targetIndex = tabOrder.indexOf(targetTab);
    return targetIndex < currentIndex;
  };

  const handleValidatedTabClick = async (tabName) => {
    if (activeTab === tabName) return;

    const isMovingForward = isForwardNavigation(activeTab, tabName);
    const isMovingBackward = isBackwardNavigation(activeTab, tabName);

    if ((isMovingForward || isMovingBackward) && formik) {
      const touchedFields = {};
      Object.keys(formik.values).forEach((key) => {
        touchedFields[key] = true;
      });
      formik.setTouched(touchedFields, true);

      const errors = await formik.validateForm();
      const hasErrors = Object.keys(errors).length > 0;

      if (hasErrors) {
        setToastAction({
          isVisible: true,
          message: isMovingForward
            ? 'Please fix validation errors before proceeding to the next tab'
            : 'Please fix validation errors before returning to the previous tab',
          type: 'error',
        });
        return;
      }
    }

    setActiveTab(tabName);
  };

  return (
    <div className="col-lg-3" id="sidebar">
      <div
        className="p-3 bg-white rounded-bottom shadow-1 scroll-custom border-top"
        style={{ height: 'calc(100vh - 195px)', borderBottomRightRadius: '0 !important' }}
      >
        <div className="template-sidebar">
          <h4 className="mb-3 fs-14px fw-500">Template Setup</h4>

          <div className="d-flex align-items-center gap-2 flex-wrap">
            {['configure', 'additional_setup', 'customise'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                onClick={() => handleValidatedTabClick(tab)}
                aria-label={`${tab} tab`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1).replace('_', ' ')}
              </button>
            ))}
          </div>
          <div className="tab-content mt-3">
            {activeTab === 'configure' && (
              <ConfigureTabContent formik={formik} setToastAction={setToastAction} />
            )}
            {activeTab === 'additional_setup' && <AdditionalTabContent formik={formik} />}
            {activeTab === 'customise' && <CustomiseTabContent formik={formik} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditTemplatePurchaseInvoiceSidebar;
