/* eslint-disable no-nested-ternary */
/* eslint-disable indent */
/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState, useRef } from 'react';
import Checkbox from '../../../../common/components/forms/Checkbox';

function RightPanelSelectedFeatures({
  selectedFeatures = [],
  featureCategories = [],
  featureProducts = [],
  onFeatureSelect,
  onFeatureDeselect,
  searchTerm = '',
  resetSelection = false,
  formik,
}) {
  // Default feature IDs that should be selected initially
  const defaultSelectedFeatureIds = ['12', '13', '14', '15', '16', '17'];

  // Set default selectedFeatures in formik on component initialization
  useEffect(() => {
    if (
      formik &&
      (!formik.values.selectedFeatures || formik.values.selectedFeatures.length === 0)
    ) {
      formik.setFieldValue('selectedFeatures', defaultSelectedFeatureIds);
    }
  }, []);

  // Use our default IDs if selectedFeatures is empty
  const effectiveSelectedFeatures =
    selectedFeatures.length > 0
      ? selectedFeatures
      : formik?.values?.selectedFeatures?.length > 0
      ? formik.values.selectedFeatures
      : defaultSelectedFeatureIds;

  const [groupedFeatures, setGroupedFeatures] = useState({});
  const [expandedCategories, setExpandedCategories] = useState({});
  const initialRender = useRef(true);
  const [localCheckedState, setLocalCheckedState] = useState({});
  const [forceUpdate, setForceUpdate] = useState(0);
  const prevSelectedFeatures = useRef(effectiveSelectedFeatures);

  function extractProductFeatureIds(data) {
    const productFeatureIds = [];
    Object.keys(data).forEach((categoryId) => {
      const features = data[categoryId];
      if (Array.isArray(features)) {
        features.forEach((feature) => {
          if (feature?.id && feature?.type === 'product_features') {
            productFeatureIds.push(feature.id);
          }
        });
      }
    });
    return productFeatureIds;
  }

  // Secondary effect to update when grouped features change
  useEffect(() => {
    if (Object.keys(groupedFeatures).length > 0) {
      // Extract the product IDs from grouped features
      const updatedSelectedFeatures = extractProductFeatureIds(groupedFeatures);

      // Only update if there's a difference to avoid loops
      if (
        updatedSelectedFeatures.length !== effectiveSelectedFeatures.length ||
        !updatedSelectedFeatures.every((id) => effectiveSelectedFeatures.includes(id))
      ) {
        if (formik) {
          formik.setFieldValue('selectedFeatures', updatedSelectedFeatures);
        }
      }
    }
  }, [groupedFeatures, effectiveSelectedFeatures]);

  // Initialize localCheckedState with selectedFeatures when component mounts
  useEffect(() => {
    if (initialRender.current) {
      const initialCheckedState = {};
      effectiveSelectedFeatures.forEach((id) => {
        initialCheckedState[id] = false;
      });

      setLocalCheckedState(initialCheckedState);
      initialRender.current = false;
      prevSelectedFeatures.current = [...effectiveSelectedFeatures];
    }
  }, []);

  // When new features are added or removed
  useEffect(() => {
    // Handle new features being added
    const newFeatures = effectiveSelectedFeatures.filter(
      (id) => !prevSelectedFeatures.current.includes(id)
    );
    if (newFeatures.length > 0) {
      const updatedCheckedState = { ...localCheckedState };
      newFeatures.forEach((id) => {
        updatedCheckedState[id] = false;
      });
      setLocalCheckedState(updatedCheckedState);
      prevSelectedFeatures.current = [...effectiveSelectedFeatures];
      setForceUpdate((prev) => prev + 1);
    }

    // Handle features being removed
    const removedFeatures = prevSelectedFeatures.current.filter(
      (id) => !effectiveSelectedFeatures.includes(id)
    );
    if (removedFeatures.length > 0) {
      const updatedCheckedState = { ...localCheckedState };
      removedFeatures.forEach((id) => {
        delete updatedCheckedState[id];
      });
      setLocalCheckedState(updatedCheckedState);
      prevSelectedFeatures.current = [...effectiveSelectedFeatures];
      setForceUpdate((prev) => prev + 1);
    }

    // Handle case when all features are removed
    if (prevSelectedFeatures.current.length > 0 && effectiveSelectedFeatures.length === 0) {
      prevSelectedFeatures.current = [];
      setLocalCheckedState({});
      setForceUpdate((prev) => prev + 1);
    }
  }, [effectiveSelectedFeatures, localCheckedState]);

  // Group features by category
  useEffect(() => {
    if (featureCategories.length > 0 && featureProducts.length > 0) {
      const groupedByCategory = {};
      featureCategories.forEach((category) => {
        groupedByCategory[category.id] = [];
      });

      effectiveSelectedFeatures.forEach((featureId) => {
        const feature = featureProducts.find((f) => f.id === featureId);
        if (feature) {
          const categoryId = feature.attributes.feature_category_id.toString();
          if (!groupedByCategory[categoryId]) {
            groupedByCategory[categoryId] = [];
          }
          groupedByCategory[categoryId].push(feature);
        }
      });

      setGroupedFeatures(groupedByCategory);

      const expanded = {};
      Object.keys(groupedByCategory).forEach((categoryId) => {
        if (groupedByCategory[categoryId].length > 0) {
          expanded[categoryId] = true;
        }
      });
      setExpandedCategories(expanded);
    } else {
      setGroupedFeatures({});
      setExpandedCategories({});
    }
  }, [effectiveSelectedFeatures, featureCategories, featureProducts]);

  // Reset selections when requested
  useEffect(() => {
    if (resetSelection) {
      const newCheckedState = {};
      effectiveSelectedFeatures.forEach((id) => {
        newCheckedState[id] = false;
      });
      setLocalCheckedState(newCheckedState);
      setForceUpdate((prev) => prev + 1);
    }
  }, [resetSelection, effectiveSelectedFeatures]);

  // Toggle category expansion
  const toggleCategory = (categoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  // Handle feature checkbox toggle
  const handleFeatureSelection = (featureId, isChecked) => {
    setLocalCheckedState((prev) => ({
      ...prev,
      [featureId]: isChecked,
    }));

    if (isChecked) {
      if (onFeatureSelect) {
        onFeatureSelect(featureId, true);
      }
    } else if (onFeatureDeselect) {
      onFeatureDeselect(featureId, false);
    }
    setForceUpdate((prev) => prev + 1);
  };

  // Get selected features for a category
  const getSelectedCategoryFeatures = (categoryId) =>
    featureProducts.filter(
      (feature) =>
        feature.attributes.feature_category_id.toString() === categoryId &&
        effectiveSelectedFeatures.includes(feature.id)
    );

  // Handle "select all" for a category
  const handleSelectAllCategoryFeatures = (categoryId, isChecked) => {
    const featuresInCategory = getSelectedCategoryFeatures(categoryId);
    const featureIds = featuresInCategory.map((f) => f.id);
    const newCheckedState = { ...localCheckedState };
    featureIds.forEach((id) => {
      newCheckedState[id] = isChecked;
    });
    setLocalCheckedState(newCheckedState);

    if (isChecked) {
      if (onFeatureSelect) {
        onFeatureSelect(featureIds, true, true);
      }
    } else if (onFeatureDeselect) {
      onFeatureDeselect(featureIds, false, true);
    }
    setForceUpdate((prev) => prev + 1);
  };

  // Get category name by ID
  const getCategoryName = (categoryId) => {
    const category = featureCategories.find((cat) => cat.id === categoryId);
    return category ? category.attributes.category_name : 'Unknown Category';
  };

  // Check if any features are selected for a category
  const hasSelectedFeatures = (categoryId) =>
    groupedFeatures[categoryId] && groupedFeatures[categoryId].length > 0;

  // Check if all features in a category are selected for transfer
  const areAllFeaturesSelected = (categoryId) => {
    const featuresInCategory = getSelectedCategoryFeatures(categoryId);
    return (
      featuresInCategory.length > 0 &&
      featuresInCategory.every((feature) => !!localCheckedState[feature.id])
    );
  };

  // Filter features based on search term
  const getFilteredFeatures = (features) => {
    if (!searchTerm) return features;
    const searchValue = searchTerm.toLowerCase();
    return features.filter((feature) =>
      feature.attributes.feature_name.toLowerCase().includes(searchValue)
    );
  };

  // Check if checkbox is checked for a single feature
  const isFeatureChecked = (featureId) => !!localCheckedState[featureId];

  return (
    <div
      className="scroll-custom"
      style={{
        height: 'calc(50vh - 107px)',
        overflowY: 'scroll',
      }}
    >
      {Object.keys(groupedFeatures).map((categoryId) => (
        <div key={`category-${categoryId}-${forceUpdate}`}>
          {hasSelectedFeatures(categoryId) && (
            <>
              <div
                className="d-flex align-items-center justify-content-between py-3"
                style={{ borderBottom: '1px solid #C3CEE9' }}
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="cursor-pointer" onClick={() => toggleCategory(categoryId)}>
                    {expandedCategories[categoryId] ? (
                      <img
                        className="accodian-image-minus"
                        src="/sub-and-billing/accodian-minus.svg"
                        alt="Collapse"
                      />
                    ) : (
                      <img
                        className="accodian-image-plus"
                        src="/sub-and-billing/accodian-plus.svg"
                        alt="Expand"
                      />
                    )}
                  </div>
                  <div>
                    <h4
                      className="fs-13px fw-500 m-0 cursor-pointer"
                      onClick={() => toggleCategory(categoryId)}
                    >
                      {getCategoryName(categoryId)}
                    </h4>
                  </div>
                </div>
                <div>
                  <Checkbox
                    id={`selected-category-${categoryId}-${forceUpdate}`}
                    checked={areAllFeaturesSelected(categoryId)}
                    onChange={(e) => handleSelectAllCategoryFeatures(categoryId, e.target.checked)}
                  />
                </div>
              </div>
              <div
                className={
                  expandedCategories[categoryId]
                    ? 'accdian-content-checked'
                    : 'accdian-content-checked d-none'
                }
              >
                <ul className="ps-0 m-0">
                  {getFilteredFeatures(getSelectedCategoryFeatures(categoryId)).map((feature) => (
                    <li
                      key={`feature-${feature.id}-${forceUpdate}`}
                      className="px-4 py-3"
                      style={{ borderBottom: '1px solid #C3CEE9' }}
                    >
                      <div className="d-flex align-items-center">
                        <Checkbox
                          id={`selected-feature-${feature.id}-${forceUpdate}`}
                          title={feature.attributes.feature_name}
                          checked={isFeatureChecked(feature.id)}
                          onChange={(e) => handleFeatureSelection(feature.id, e.target.checked)}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      ))}
      {Object.values(groupedFeatures).every((features) => features.length === 0) && (
        <div className="d-flex align-items-center w-100" style={{ height: '375px' }}>
          <div
            className="p-3 w-100"
            style={{ borderBottom: '1px solid #C3CEE9', borderTop: '1px solid #C3CEE9' }}
          >
            <p className="fs-13px fw-normal m-0 text-center">No Features Selected!</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default RightPanelSelectedFeatures;
