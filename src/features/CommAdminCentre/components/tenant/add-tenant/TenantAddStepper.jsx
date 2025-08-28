/* eslint-disable no-console */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import countryCodes from 'country-codes-list';
import { useFormik } from 'formik';
import Step2 from './Step2';
import Step3 from './Step3';
import Step4 from './Step4';
import {
  TenantCreating,
  TenantUpdating,
} from '../../../../../common/api-collection/TenantAdmin/Tenant';
import GetCountries from '../../../../../common/api-collection/Common/Countries';
import PlanConformModal from '../modal/PlanConformModal';

const STEPS_CONFIG = {
  'free-trial': [
    { label: 'Creation Type', component: Step2 },
    { label: 'Tenant Details', component: Step3 },
  ],
  subscription: [
    { label: 'Creation Type', component: Step2 },
    { label: 'Tenant Details', component: Step3 },
    { label: 'Upload KYC', component: Step4 },
  ],
  'edit-mode': [{ label: 'Creation Type', component: Step2 }],
};

function TenantAddStepper({
  tenantId,
  tenantType,
  setIsModalOpen,
  onTypeChange,
  setToastAction,
  isEditMode,
  isModalOpen,
  tenantDetails,
}) {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const STEPS = STEPS_CONFIG[tenantType === 'free-trial' ? 'free-trial' : 'subscription'];
  const isLastStep = currentStep === STEPS.length - 1;
  const isFirstStep = currentStep === 0;
  const CurrentStepComponent = STEPS[currentStep].component;
  const [isLoading, setIsLoading] = useState(false);
  const [countries, setCountries] = useState([]);
  const [clearData, setClearData] = useState(false);
  const countryCodeListData = countryCodes.customList('countryCode', '+{countryCallingCode}');

  const handleTenantAdding = (formik) => {
    setIsLoading(true);
    const { values } = formik;
    const data = {
      type: 'organizations',
      attributes: {
        country_id: parseInt(values?.country, 10),
        name: values?.companyName,
        email: values?.adminEmail,
        phone: values?.adminPhone?.number,
        address: values?.address,
        website: values?.website,
        pincode: values?.zipCode,
        plan_id: values?.uploadKYC ? parseInt(values?.uploadKYC, 10) : 1,
        meta: {
          interested_module: 'chat',
        },
      },
    };
    TenantCreating(data)
      ?.then((res) => {
        const updatekycdata = {
          plan_id: res?.data?.id,
          kyc_document_ids: formik?.values?.kycDocumentIds,
        };
        console.log('updatekycdata :', updatekycdata);
        setTimeout(() => {
          setIsModalOpen({ isVisible: true, type: 'tenant-created' });
          formik.resetForm();
          setClearData(true);
          setIsLoading(false);
          formik?.resetForm();
        }, 1000);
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
        setIsLoading(false);
      });
  };

  const handleTenantUpdating = (formik) => {
    setIsLoading(true);
    const { values } = formik;
    const data = {
      type: 'organizations',
      attributes: {
        id: parseInt(tenantId, 10),
        country_id: parseInt(values?.country, 10),
        name: values?.companyName,
        email: values?.adminEmail,
        phone: values?.adminPhone?.number,
        address: values?.address,
        website: values?.website,
        pincode: values?.zipCode,
        plan_id: values?.uploadKYC ? parseInt(values?.uploadKYC, 10) : 1,
        meta: {
          interested_module: 'chat',
        },
      },
    };
    TenantUpdating(data, tenantId)
      ?.then((res) => {
        const updatekycdata = {
          plan_id: res?.data?.id,
          kyc_document_ids: formik?.values?.kycDocumentIds,
        };
        console.log('updatekycdata :', updatekycdata);
        setTimeout(() => {
          setIsModalOpen({ isVisible: true, type: 'tenant-created' });
          formik.resetForm();
          setClearData(true);
          setIsLoading(false);
          formik?.resetForm();
        }, 1000);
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
        setIsLoading(false);
      });
  };

  const validate = (values) => {
    const errors = {};
    if (currentStep === 0) {
      if (!values.companyName) errors.companyName = 'Company name is required';
      if (!values.country) errors.country = 'Country is required';
      if (!values.adminEmail) {
        errors.adminEmail = 'Email is required';
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.adminEmail)) {
        errors.adminEmail = 'Invalid email address';
      }
      if (!values.adminPhone?.number || values.adminPhone?.number === '+91') {
        errors.adminPhone = { number: 'Phone number is required' };
      } else {
        const phoneStr = values.adminPhone?.number.toString().trim();
        if (!phoneStr.startsWith('+91')) {
          errors.adminPhone = {
            number: 'Phone number must start with +91',
          };
        } else if (!/^\+91\d{10}$/.test(phoneStr)) {
          errors.adminPhone = {
            number: 'Phone number must be +91 followed by exactly 10 digits',
          };
        }
      }
      if (!values.address) errors.address = 'Address is required';
      if (!values.zipCode) errors.zipCode = 'Zip code is required';
      if (!values.website) {
        errors.website = 'Website is required';
      } else if (
        !/^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/.test(
          values.website
        )
      ) {
        errors.website = 'Invalid website address';
      }
    }

    if (currentStep === 1) {
      if (values.kycDocumentIds.length !== 4) {
        errors.kycDocumentIds = 'Please upload KYC documents';
      }
      if (!values.kycConfirmation) errors.kycConfirmation = 'KYC confirmation is required';
    }

    if (currentStep === 2 && tenantType !== 'free-trial' && !values.uploadKYC) {
      errors.uploadKYC = 'Please select a subscription plan';
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      companyName: '',
      country: '',
      adminEmail: '',
      adminPhone: {
        number: '',
      },
      address: '',
      website: '',
      zipCode: '',
      kycDocumentIds: [],
      kycConfirmation: false,
      uploadKYC: '',
    },
    validate,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: () => {
      if (currentStep < STEPS.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else if (tenantId && tenantDetails) {
        handleTenantUpdating(formik);
      } else {
        setIsModalOpen({
          isVisible: true,
          type: 'plan-conform',
          title: tenantType === 'free-trial' ? 'Start as a Free Trial' : 'Use Comm Subscription',
        });
      }
    },
  });

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const getStepStatus = (index) => {
    if (index < currentStep) return 'completed-step';
    if (index === currentStep) return 'active';
    return 'inactive';
  };

  useEffect(() => {
    if (tenantId && tenantDetails) {
      const formatPhoneNumber = (input) => {
        if (typeof input !== 'string') return '';
        return input.replace(/\s+/g, '');
      };
      const formattedNumber = formatPhoneNumber(tenantDetails?.owner?.phone);
      formik.setValues({
        companyName: tenantDetails?.attributes?.name || '',
        country: tenantDetails?.attributes?.country_id || '',
        adminEmail: tenantDetails?.owner?.email || '',
        adminPhone: {
          number: formattedNumber || '',
        },
        address: tenantDetails?.attributes?.address || '',
        website: tenantDetails?.attributes?.website || '',
        zipCode: tenantDetails?.attributes?.pincode || '',
        kycDocumentIds: [],
        uploadKYC: tenantDetails?.attributes?.planId ?? 1,
      });
    }
  }, [tenantDetails]);

  useEffect(() => {
    GetCountries()?.then((response) => {
      setCountries(response?.data);
    });
  }, []);

  return (
    <div className="stepper-container">
      <ul className="stepper">
        {STEPS.map((step, index) => (
          <React.Fragment key={step.label}>
            <li className={`step ${getStepStatus(index)} pe-none`}>
              <span className="step-number">{index + 1}</span>
              <span className="step-label">{step.label}</span>
            </li>
            {index < STEPS.length - 1 && <div className={`step-line ${getStepStatus(index)}`} />}
          </React.Fragment>
        ))}
      </ul>
      <div className="row justify-content-center w-100">
        <div className="col-lg-8">
          <div className="step-tenant-content">
            <div className="form-container">
              <CurrentStepComponent
                formik={formik}
                countries={countries}
                countryCodes={countryCodeListData}
                setToastAction={setToastAction}
                setIsModalOpen={setIsModalOpen}
                tenantType={tenantType}
                currentStep={currentStep}
                clearData={clearData}
                setClearData={setClearData}
                tenantId={tenantId}
                isEditMode={isEditMode}
              />
            </div>
          </div>
          <div className="stepper-tenant-buttons mt-4">
            {isLastStep ? (
              <button
                type="button"
                className="button__black__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center text-white"
                onClick={formik.handleSubmit}
                disabled={isLoading}
              >
                Add
              </button>
            ) : (
              <button
                type="button"
                onClick={formik.handleSubmit}
                className="button__black__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center text-white"
                disabled={isLoading}
              >
                Next
              </button>
            )}
            {(isFirstStep || currentStep === 1 || currentStep === 2) && (
              <>
                <a
                  href="#/"
                  className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
                  onClick={(e) => {
                    e.preventDefault();
                    if (isEditMode) {
                      navigate(-1);
                    } else {
                      onTypeChange('select-type');
                    }
                  }}
                >
                  Cancel
                </a>
                {!isFirstStep && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
                  >
                    Back
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <PlanConformModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'plan-conform'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '', userDetail: null });
        }}
        actionKey={() => {
          handleTenantAdding(formik);
        }}
        title={isModalOpen?.title}
        isLoading={isLoading}
      />
    </div>
  );
}

export default TenantAddStepper;
