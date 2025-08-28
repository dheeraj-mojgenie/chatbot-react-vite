import React, { useState, useEffect } from 'react';
import Subscription from './Subscription';
import SelectBox from '../Selectbox';
import useStore from '../../../store';
import { TenantAllPlans } from '../../../../../common/api-collection/TenantAdmin/Tenant';
import { FeatureAll } from '../../../../../common/api-collection/PlanAndSubscription';

const TABS = [
  { id: 'commVoice', label: 'Comm Voice', type: 'voice', disabled: false },
  { id: 'commChat', label: 'Comm Chat', type: 'chat', disabled: true },
  { id: 'commDesk', label: 'Comm Desk', type: 'desk', disabled: true },
  { id: 'commCampaign', label: 'Comm Campaign', type: 'campaign', disabled: true },
];

function Step4({ formik }) {
  const [activeTab, setActiveTab] = useState('commVoice');
  const [duration, setDuration] = useState('Monthly');
  const { setToastAction } = useStore();
  const [plansData, setPlansData] = useState({
    data: [],
    isLoading: true,
  });
  const [featuresData, setFeaturesData] = useState([]);

  function transformData(originalData) {
    const transformedData = {
      data: [],
      included: originalData.included,
    };
    const includedMap = {};
    if (originalData.included) {
      originalData.included.forEach((item) => {
        const key = `${item.type}_${item.id}`;
        includedMap[key] = item;
      });
    }
    originalData.data.forEach((plan) => {
      const transformedPlan = JSON.parse(JSON.stringify(plan));
      transformedPlan.features = [];
      transformedPlan.products = [];
      if (plan.relationships) {
        if (plan.relationships.features && plan.relationships.features.data) {
          plan.relationships.features.data.forEach((featureRef) => {
            const key = `${featureRef.type}_${featureRef.id}`;
            const featureItem = includedMap[key];
            if (featureItem) {
              transformedPlan.features.push(featureItem);
            }
          });
        }
        if (plan.relationships.products && plan.relationships.products.data) {
          plan.relationships.products.data.forEach((productRef) => {
            const key = `${productRef.type}_${productRef.id}`;
            const productItem = includedMap[key];
            if (productItem) {
              transformedPlan.products.push(productItem);
            }
          });
        }
      }
      transformedData.data.push(transformedPlan);
    });
    return transformedData;
  }

  useEffect(() => {
    const fetchPlansData = async () => {
      setPlansData({
        data: [],
        isLoading: true,
      });
      try {
        const response = await TenantAllPlans();
        const updateResponse = transformData(response);
        const plans = Array.isArray(response) ? updateResponse : updateResponse?.data || [];
        if (plans.length > 0) {
          setPlansData({
            data: plans,
            isLoading: false,
          });
        } else {
          setPlansData({
            data: [],
            isLoading: false,
          });
        }
      } catch (error) {
        setPlansData({
          data: [],
          isLoading: false,
        });

        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message || 'Something went wrong!',
        });
      }
    };
    fetchPlansData();
  }, []);

  useEffect(() => {
    FeatureAll().then((response) => {
      setFeaturesData(response?.data);
    });
  }, []);

  return (
    <div>
      <h4 className="fs-14px fw-500 mt-0 mb-2 pt-2">Tenant Details</h4>
      <div className="d-lg-flex align-items-center justify-content-between">
        <div>
          <div className="d-flex align-items-center gap-2 flex-wrap mb-lg-0 mb-3">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                  activeTab === tab.id ? 'active' : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
                disabled={tab?.disabled}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <SelectBox
            options={[
              { id: 'Monthly', label: 'Monthly', value: 'Monthly' },
              { id: 'Quarterly', label: 'Quarterly', value: 'Quarterly' },
              { id: 'Yearly', label: 'Yearly', value: 'Yearly' },
            ]}
            selected={duration}
            onSelect={(value) => setDuration(value)}
          />
        </div>
      </div>
      <div className="mt-3">
        <Subscription
          formik={formik}
          plansData={plansData}
          featuresData={featuresData}
          duration={duration}
        />
      </div>
    </div>
  );
}

export default Step4;
