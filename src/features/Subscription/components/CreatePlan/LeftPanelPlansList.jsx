/* eslint-disable implicit-arrow-linebreak */
import React, { useState, useEffect } from 'react';
import RadioButtonCircleUnchecked from '../../../../common/components/forms/RadioButtonCircleUnchecked';

const featureProducts = [
  {
    type: 'product_features',
    id: '1',
    attributes: {
      feature_category_id: 1,
      feature_name: 'Call Flow',
      created_at: '2025-04-29T09:54:41.000000Z',
      updated_at: '2025-04-29T09:54:41.000000Z',
    },
  },
  {
    type: 'product_features',
    id: '2',
    attributes: {
      feature_category_id: 1,
      feature_name: 'Number Masking',
      created_at: '2025-04-29T09:54:41.000000Z',
      updated_at: '2025-04-29T09:54:41.000000Z',
    },
  },
  {
    type: 'product_features',
    id: '3',
    attributes: {
      feature_category_id: 2,
      feature_name: 'Number Portability',
      created_at: '2025-04-29T09:54:41.000000Z',
      updated_at: '2025-04-29T09:54:41.000000Z',
    },
  },
  {
    type: 'product_features',
    id: '4',
    attributes: {
      feature_category_id: 2,
      feature_name: 'Call Back List',
      created_at: '2025-04-29T09:54:41.000000Z',
      updated_at: '2025-04-29T09:54:41.000000Z',
    },
  },
  {
    type: 'product_features',
    id: '5',
    attributes: {
      feature_category_id: 1,
      feature_name: 'Toll Free',
      created_at: '2025-04-29T09:54:41.000000Z',
      updated_at: '2025-04-29T09:54:41.000000Z',
    },
  },
  {
    type: 'product_features',
    id: '6',
    attributes: {
      feature_category_id: 3,
      feature_name: 'Free Incoming',
      created_at: '2025-04-29T09:54:41.000000Z',
      updated_at: '2025-04-29T09:54:41.000000Z',
    },
  },
  {
    type: 'product_features',
    id: '7',
    attributes: {
      feature_category_id: 1,
      feature_name: 'Call Queue',
      created_at: '2025-04-29T09:54:41.000000Z',
      updated_at: '2025-04-29T09:54:41.000000Z',
    },
  },
];

const GrowthPLanContent = [
  {
    type: 'plans',
    id: '1',
    attributes: {
      plan_id: 'C17EF3E66C',
      country_id: 1,
      name: 'Trial Plan',
      description: 'This is a trial plan for new users.',
      remark: 'Trial period of 7 days.',
      agent_count: 5,
      number_count: 10,
      credit: 0,
      monthly_rent: null,
      monthly_discount: 0,
      quarterly_discont: 0,
      yearly_discount: 0,
      addon_agent: 0,
      agent_unit_price: 0,
      is_enabled: false,
      is_editable: true,
      created_at: '2025-04-29T09:53:05.000000Z',
      updated_at: '2025-04-29T09:53:05.000000Z',
      deleted_at: null,
    },
    relationships: {
      featuresIds: [
        {
          type: 'product_features',
          id: '1',
        },
      ],
    },
  },
  {
    type: 'plans',
    id: '2',
    attributes: {
      plan_id: '6070516B',
      country_id: 1,
      name: 'Hp Premium',
      description: 'This is a premium plan for jeena region.',
      remark: 'Includes advanced features',
      agent_count: 10,
      number_count: 1,
      credit: null,
      monthly_rent: 499.99,
      monthly_discount: 5,
      quarterly_discont: null,
      yearly_discount: 15,
      addon_agent: 0,
      agent_unit_price: null,
      is_enabled: false,
      is_editable: true,
      created_at: '2025-04-29T09:56:15.000000Z',
      updated_at: '2025-04-29T09:56:15.000000Z',
      deleted_at: null,
    },
    relationships: {
      featuresIds: [
        {
          type: 'product_features',
          id: '3',
        },
        {
          type: 'product_features',
          id: '4',
        },
      ],
    },
  },
  {
    type: 'plans',
    id: '3',
    attributes: {
      plan_id: '7CF108DA',
      country_id: 1,
      name: 'll Premium',
      description: 'This is a premium plan for jeena region.',
      remark: 'Includes advanced features',
      agent_count: 10,
      number_count: 5,
      credit: null,
      monthly_rent: 499.99,
      monthly_discount: 5,
      quarterly_discont: null,
      yearly_discount: 15,
      addon_agent: 0,
      agent_unit_price: null,
      is_enabled: false,
      is_editable: true,
      created_at: '2025-04-30T06:38:48.000000Z',
      updated_at: '2025-04-30T06:38:48.000000Z',
      deleted_at: null,
    },
    relationships: {
      featuresIds: [
        {
          type: 'product_features',
          id: '4',
        },
        {
          type: 'product_features',
          id: '5',
        },
      ],
    },
  },
];

function LeftPanelPlansList({ onPlanSelect, searchTerm = '' }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [filteredPlans, setFilteredPlans] = useState(GrowthPLanContent);

  useEffect(() => {
    if (!searchTerm) {
      setFilteredPlans(GrowthPLanContent);
      return;
    }

    const lowerSearchTerm = searchTerm.toLowerCase();
    const filtered = GrowthPLanContent.filter(
      (plan) =>
        plan.attributes.name.toLowerCase().includes(lowerSearchTerm) ||
        plan.attributes.description.toLowerCase().includes(lowerSearchTerm)
    );

    setFilteredPlans(filtered);
  }, [searchTerm]);

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
    const plan = GrowthPLanContent.find((item) => item.id === planId);
    if (!plan) return;
    const planFeatureIds = plan.relationships?.featuresIds?.map((feature) => feature.id) || [];
    const planFeatures = featureProducts.filter((feature) => planFeatureIds.includes(feature.id));
    const featureIds = planFeatures.map((feature) => feature.id);

    if (onPlanSelect) {
      onPlanSelect(featureIds, true, plan.attributes.name);
    }
  };

  return (
    <div className="scroll-custom" style={{ height: 'calc(100% - 107px)', overflowY: 'auto' }}>
      <h4 className="fs-13px m-0 py-3 fw-normal">
        &quot;
        <span className="fw-500">
          {selectedPlan
            ? GrowthPLanContent.find((item) => item.id === selectedPlan)?.attributes?.name
            : 'No'}
        </span>
        &quot; Plan selected
      </h4>

      {filteredPlans.length > 0 ? (
        <ul className="growth__plan__list ps-0">
          {filteredPlans.map((item) => (
            <li className="d-flex align-items-center justify-content-between py-3" key={item.id}>
              <div>
                <RadioButtonCircleUnchecked
                  name={`plan-${item.id}`}
                  id={`plan-${item.id}`}
                  title={item.attributes.name}
                  checked={selectedPlan === item.id}
                  onClick={() => handlePlanSelect(item.id)}
                />
              </div>
              <p className="m-0 fs-14px">{item.relationships?.featuresIds?.length || 0} Features</p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-center py-4 fs-13px">No plans match your search criteria.</div>
      )}
    </div>
  );
}

export default LeftPanelPlansList;
