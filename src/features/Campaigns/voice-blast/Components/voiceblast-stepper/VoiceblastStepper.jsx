import React from 'react';
import '../../../../../styles/scss/components/voice-blaster-stepper.scss';
import GetStarted from './GetStarted';
import Compose from './Compose';
import Configuration from './Configuration';
import Recipients from './Recipients';
import PreView from './PreView';

const tabList = [
  { label: 'Get Started', icon: '/campaign/play-button.svg' },
  { label: 'Compose', icon: '/campaign/write.svg' },
  { label: 'Configuration', icon: '/campaign/setting.svg' },
  { label: 'Recipients', icon: '/campaign/team.svg' },
  { label: 'PreView', icon: '/campaign/preview__icon.svg' },
];

function VoiceblastStepper({
  loading,
  setShowModal,
  setVoiceType,
  formik,
  voiceCategoriesList,
  onCancel,
  voiceLibraryList,
  setVoiceLibraryList,
  active,
  setActive,
  callflowList,
  didNumberList,
  campainList,
  campainContactList,
  departmentsList,
  agentsList,
  voiceLibraryListAll,
  formikFormErrors,
  setToastAction,
}) {
  const getTabClassName = (index) => {
    const isActive = formik.values.activeTabStep === index;
    const isClickable = formik.values.clickedTabs.includes(index);
    if (isActive) {
      return 'tab-active';
    }
    if (isClickable) {
      return 'tab-clickable';
    }
    return 'tab-disabled';
  };

  const handleNextHandler = () => {
    const nextStep = Math.min(formik.values.activeTabStep + 1, formik.values.stepsLength);
    formik.setFieldValue('clickTabValue', nextStep);
    formik.handleSubmit();
  };

  const handleBackHandler = () => {
    const prevStep = Math.max(formik.values.activeTabStep - 1, 0);
    formik.setFieldValue('activeTabStep', prevStep);
  };

  const isTabValid = (validationResult, index) => {
    if (!validationResult || typeof validationResult !== 'object') {
      return false;
    }
    const tabs = Object.keys(validationResult);
    for (let i = 0; i < index; i += 1) {
      if (!tabs.includes(`tab${i}`) || !validationResult[`tab${i}`]) {
        return false;
      }
    }
    return true;
  };

  function filterAndConvert(obj) {
    const filteredKeys = Object.keys(obj).filter((key) => !obj[key]);
    const output = filteredKeys.map((key) => key.replace('tab', ''));
    return output.join(' ');
  }

  const handleTabClickable = (index) => {
    if (getTabClassName(index) === 'tab-clickable') {
      if (isTabValid(formikFormErrors, index)) {
        formik.setFieldValue('clickTabValue', index);
        formik.handleSubmit();
      } else {
        const result = filterAndConvert(formikFormErrors);
        formik.setFieldValue('clickTabValue', parseInt(result, 10));
        formik.handleSubmit();
      }
    }
  };

  return (
    <div>
      <div
        className="d-flex justify-content-center stepper-tab-wrap-outer pb-3"
        style={{ width: '100%' }}
      >
        {/* <li className="px-3 py-2
         rounded fs-13px fw-500 text-center position-relative tab-disabled rounded-5">
          <img className="me-2" src="/campaign/preview__icon.svg" alt="" />
          Preview
        </li> */}
        <ul
          className="d-flex align-items center justify-content-center stepper-tab-wrap"
          style={{ gap: '55px' }}
        >
          {tabList?.map((step, index) => (
            <li
              key={index}
              className={`px-3 py-2 rounded fs-13px fw-500 text-center position-relative  ${getTabClassName(
                index
              )} compose__edit__tab rounded-5`}
              onClick={() => handleTabClickable(index)}
            >
              <img className="me-2" src={step.icon} alt="" />
              {step.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-3" style={{ maxWidth: '928px' }}>
        {formik.values?.activeTabStep === 0 && (
          <GetStarted formik={formik} handleClick={handleNextHandler} onCancel={onCancel} />
        )}

        {formik.values?.activeTabStep === 1 && (
          <Compose
            formik={formik}
            handleClick={handleNextHandler}
            handleBack={handleBackHandler}
            onCancel={onCancel}
            setShowModal={setShowModal}
            setVoiceType={setVoiceType}
            voiceLibraryList={voiceLibraryList}
            setVoiceLibraryList={setVoiceLibraryList}
            active={active}
            setActive={setActive}
            callflowList={callflowList}
            voiceCategoriesList={voiceCategoriesList}
            voiceLibraryListAll={voiceLibraryListAll}
          />
        )}

        {formik.values?.activeTabStep === 2 && (
          <Configuration
            formik={formik}
            handleClick={handleNextHandler}
            handleBack={handleBackHandler}
            onCancel={onCancel}
            didNumberList={didNumberList}
            campainList={campainList}
            agentsList={agentsList}
            departmentsList={departmentsList}
          />
        )}

        {formik.values?.activeTabStep === 3 && (
          <Recipients
            formik={formik}
            handleClick={handleNextHandler}
            handleBack={handleBackHandler}
            onCancel={onCancel}
            campainContactList={campainContactList?.data}
            setToastAction={setToastAction}
          />
        )}

        {formik.values?.activeTabStep === 4 && (
          <PreView
            formik={formik}
            loading={
              (loading?.isLoading && loading?.type === 'create-campgain') ||
              (loading?.isLoading && loading?.type === 'update-campgain')
            }
            handleBack={handleBackHandler}
            onCancel={onCancel}
          />
        )}
      </div>
    </div>
  );
}

export default VoiceblastStepper;
