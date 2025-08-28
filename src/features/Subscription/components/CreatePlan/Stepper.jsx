/* eslint-disable no-shadow */
/* eslint-disable no-param-reassign */
/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import Step1PlanDetails from './Step1PlanDetails';
import Step2PlanFeatures from './Step2PlanFeatures';
import Step3PlanPricing from './Step3PlanPricing';
import Step4PlanAddOns from './Step4PlanAddOns';
import StepperHeader from '../StepperHeader';
import StepperBottom from '../StepperBottom';
import PlanCreatedModal from './PlanCreatedModal';
import {
  CreatePlanAndSubscription,
  FeatureAll,
  FeatureCatogoriesAll,
  GetPlanAndSubscriptionDetails,
  UpdatePlanAndSubscription,
} from '../../../../common/api-collection/PlanAndSubscription';
import useStore from '../../store/store';
import GetCountries from '../../../../common/api-collection/Common/Countries';

const steps = [
  {
    id: 1,
    title: 'Plan Details',
  },
  {
    id: 2,
    title: 'Plan Features',
  },
  {
    id: 3,
    title: 'Plan Pricing',
  },
  {
    id: 4,
    title: 'Plan Add-Ons',
  },
];

function Stepper({ planId }) {
  const { show, setShow, setToastAction } = useStore();
  const [stepDetails, setStepDetails] = useState({ completedSteps: [], currentStep: 1 });
  const [refresh, setRefresh] = useState(false);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [countries, setCountries] = useState([]);
  const [catogories, setCatogories] = useState([]);
  const [features, setFeatures] = useState([]);

  function combineFeatureCategories(categories, features) {
    const combinedArray = JSON.parse(JSON.stringify(categories));
    combinedArray.forEach((category) => {
      category.features = [];
    });
    const categoryMap = {};
    combinedArray.forEach((category) => {
      categoryMap[category.id] = category;
    });
    features.forEach((feature) => {
      const categoryId = String(feature.attributes.feature_category_id);
      if (categoryMap[categoryId]) {
        const featureCopy = JSON.parse(JSON.stringify(feature));
        categoryMap[categoryId].features.push(featureCopy);
      }
    });

    return combinedArray;
  }

  const navigate = useNavigate();

  const handlePlanUpdating = (formik) => {
    setDataSubmitting(true);
    if (planId) {
      const data = {
        type: 'plans',
        attributes: {
          id: parseInt(planId, 10),
          name: formik?.values.planName,
          country_id: formik?.values.country,
          product_id: formik?.values.assignProductId ? 1 : 1, // ?
          description: formik?.values.planDescription,
          remark: formik?.values.planRemarks,
          features: formik?.values.selectedFeatures,
          agent_count: formik?.values.agentsCount,
          number_count: formik?.values.virtualNumbersCount, // ?
          virtual_number_count: formik?.values.virtualNumbersCount,
          monthly_rent: formik?.values.planRental,
          credit: formik?.values.planCredit,
          monthly_discount: formik?.values.monthlyDiscount,
          quarterly_discount: formik?.values.quarterlyDiscount,
          yearly_discount: formik?.values.yearlyDiscount,
          addon_agent: formik?.values.add_onAgents, // ?
          agent_unit_price: formik?.values.add_onUnitPrice, // ?
        },
      };
      UpdatePlanAndSubscription(data, parseInt(planId, 10))
        ?.then(() => {
          setShow({ isVisible: true, type: 'plan-created-modal', title: 'Plan Updated!' });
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
          setDataSubmitting(false);
        });
    } else {
      const data = {
        type: 'plans',
        attributes: {
          name: formik?.values.planName,
          country_id: formik?.values.country,
          product_id: formik?.values.assignProductId ? 1 : 1, // ?
          description: formik?.values.planDescription,
          remark: formik?.values.planRemarks,
          features: formik?.values.selectedFeatures,
          agent_count: formik?.values.agentsCount,
          number_count: formik?.values.virtualNumbersCount, // ?
          virtual_number_count: formik?.values.virtualNumbersCount,
          monthly_rent: formik?.values.planRental,
          credit: formik?.values.planCredit,
          monthly_discount: formik?.values.monthlyDiscount,
          quarterly_discount: formik?.values.quarterlyDiscount,
          yearly_discount: formik?.values.yearlyDiscount,
          addon_agent: formik?.values.add_onAgents,
          agent_unit_price: formik?.values.add_onUnitPrice,
        },
      };
      CreatePlanAndSubscription(data)
        ?.then(() => {
          setShow({ isVisible: true, type: 'plan-created-modal', title: 'Plan Created!' });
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
          setDataSubmitting(false);
        });
    }
  };

  const validate = (data) => {
    const errors = {};
    if (stepDetails.currentStep === 1) {
      if (!data.planName) {
        errors.planName = 'plan name is required';
      }
      if (!data.country || data.country === '') {
        errors.country = 'country is required';
      }
      if (data.assignProductId.length === 0) {
        errors.assignProductId = 'assign product id is required';
      }
      if (!data.planDescription) {
        errors.planDescription = 'plan description is required';
      }
      if (!data.planRemarks) {
        errors.planRemarks = 'plan remarks is required';
      }
    }

    if (stepDetails.currentStep === 2) {
      if (!data.selectedFeatures || data.selectedFeatures.length === 0) {
        errors.selectedFeatures = 'select at least one feature';
      }
    }

    if (stepDetails.currentStep === 3) {
      if (!data.agentsCount && data.agentsCount !== 0) {
        errors.agentsCount = 'agents count is required';
      }
      if (!data.virtualNumbersCount && data.virtualNumbersCount !== 0) {
        errors.virtualNumbersCount = 'virtual numbers is required';
      }
      if (!data.planRental && data.planRental !== 0) {
        errors.planRental = 'plan rental is required';
      }
      if (!data.planCredit && data.planCredit !== 0) {
        errors.planCredit = 'plan credit is required';
      }
      if (!data.monthlyDiscount && data.monthlyDiscount !== 0) {
        errors.monthlyDiscount = 'monthly discount is required';
      }
      if (!data.quarterlyDiscount && data.quarterlyDiscount !== 0) {
        errors.quarterlyDiscount = 'quarterly discount is required';
      }
      if (!data.yearlyDiscount && data.yearlyDiscount !== 0) {
        errors.yearlyDiscount = 'yearly discount is required';
      }
    }

    if (stepDetails.currentStep === 4 && data.add_onAgents === true) {
      if (!data.add_onUnitPrice && data.add_onUnitPrice !== 0) {
        errors.add_onUnitPrice = 'unit price is required';
      }
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      formActionType: '',
      planName: '',
      country: '',
      assignProductId: [],
      planDescription: '',
      planRemarks: '',
      selectedFeatures: [],
      agentsCount: 0,
      virtualNumbersCount: 0,
      planRental: 0,
      planCredit: 0,
      monthlyDiscount: 0,
      quarterlyDiscount: 0,
      yearlyDiscount: 0,
      monthlyFinalPrice: '',
      quarterlyFinalPrice: '',
      yearlyFinalPrice: '',
      add_onAgents: false,
      add_onUnitPrice: 0,
    },
    validate,
    onSubmit: (values) => {
      if (values?.formActionType === 'next') {
        setStepDetails((prevState) => ({ ...prevState, currentStep: prevState.currentStep + 1 }));
      }
      if (values?.formActionType === 'cancel') {
        setStepDetails((prevState) => ({ ...prevState, currentStep: prevState.currentStep + 1 }));
      }

      if (values?.formActionType === 'create') {
        handlePlanUpdating(formik);
      }
    },
  });

  // function extractFeatureAndProductIds(categories, featuress) {
  //   // Create a new array with enhanced category objects
  //   const combinedArray = categories.map((category) => ({
  //     ...category,
  //     featuress: [],
  //   }));

  //   // Map features to their respective categories
  //   featuress.forEach((feature) => {
  //     const featureCategoryId = feature.attributes.feature_category_id;

  //     // Find the matching category index
  //     const categoryIndex = combinedArray.findIndex(
  //       (category) => parseInt(category.id, 10) === featureCategoryId
  //     );

  //     // If a matching category is found, add the feature to its features array
  //     if (categoryIndex !== -1) {
  //       combinedArray[categoryIndex].featuress.push(feature);
  //     }
  //   });

  //   return combinedArray;
  // }

  useEffect(() => {
    if (planId) {
      GetPlanAndSubscriptionDetails(planId)?.then((response) => {
        // const normalizedData = normalize(response);
        formik.setFieldValue('planName', response?.data?.attributes?.name);
        formik.setFieldValue('country', response?.data?.attributes?.country_id);

        formik.setFieldValue('planDescription', response?.data?.attributes?.description);
        formik.setFieldValue('planRemarks', response?.data?.attributes?.remark);
        formik.setFieldValue('enable', response?.data?.attributes?.is_enabled);
        // formik.setFieldValue(
        //   'selectedFeatures',
        //   extractFeatureAndProductIds(
        //     response?.data?.relationships?.features?.data,
        //     response?.included
        //   )
        // );
        formik.setFieldValue('selectedFeatures', ['12', '13', '14', '15', '16', '17']);

        formik.setFieldValue('agentsCount', response?.data?.attributes?.agent_count);
        formik.setFieldValue('virtualNumbersCount', response?.data?.attributes?.number_count);
        formik.setFieldValue('planRental', response?.data?.attributes?.monthly_rent);
        formik.setFieldValue('planCredit', response?.data?.attributes?.credit);
        formik.setFieldValue('monthlyDiscount', response?.data?.attributes?.monthly_discount);
        formik.setFieldValue('quarterlyDiscount', response?.data?.attributes?.quarterly_discount);
        formik.setFieldValue('yearlyDiscount', response?.data?.attributes?.yearly_discount);
        formik.setFieldValue('add_onAgents', response?.data?.attributes?.addon_agent);
        formik.setFieldValue('add_onUnitPrice', response?.data?.attributes?.agent_unit_price);

        formik.setFieldValue('assignProductId', [1]);
      });
    }
  }, [planId]);

  useEffect(() => {
    GetCountries().then((response) => {
      setCountries(response?.data);
    });

    FeatureCatogoriesAll().then((response) => {
      setCatogories(response?.data);
    });

    FeatureAll().then((response) => {
      setFeatures(response?.data);
    });
  }, [planId]);

  const handleBackFormAction = () => {
    setStepDetails((prevState) => ({ ...prevState, currentStep: prevState.currentStep - 1 }));
  };

  const handleCancelFormAction = () => {
    navigate(-1);
  };

  const handlePlanCreatedDone = () => {
    setShow({ isVisible: false, type: '' });
    setRefresh(!refresh);
    formik.resetForm();
    navigate(-1);
  };

  // useEffect(() => {
  //   console.clear();
  //   console.table(formik?.values?.selectedFeatures);
  // }, [formik?.values]);

  return (
    <div className="stepper-container">
      <StepperHeader
        steps={steps}
        completedSteps={stepDetails.completedSteps}
        currentStep={stepDetails.currentStep}
        setStepDetails={setStepDetails}
      />

      <div className="step-content">
        <div className="form-container">
          {stepDetails.currentStep === 1 && (
            <Step1PlanDetails formik={formik} countries={countries} />
          )}
          {stepDetails.currentStep === 2 && (
            <Step2PlanFeatures
              featureCategorys={combineFeatureCategories(catogories, features)}
              catogoriesData={catogories}
              featuresData={features}
              formik={formik}
            />
          )}
          {stepDetails.currentStep === 3 && <Step3PlanPricing formik={formik} />}
          {stepDetails.currentStep === 4 && <Step4PlanAddOns formik={formik} />}
        </div>
      </div>
      <div className="stepper-buttons mt-4">
        <StepperBottom
          currentStep={stepDetails.currentStep}
          handleUpdateNavigation={() => {}}
          handleBackFormAction={handleBackFormAction}
          handleCancelFormAction={handleCancelFormAction}
          formik={formik}
        />
      </div>
      <PlanCreatedModal
        show={show.isVisible && show.type === 'plan-created-modal'}
        title={show?.title}
        onClose={() => setShow({ isVisible: false, type: '' })}
        onActionKey={handlePlanCreatedDone}
        isLoading={dataSubmitting}
      />
    </div>
  );
}

export default Stepper;
