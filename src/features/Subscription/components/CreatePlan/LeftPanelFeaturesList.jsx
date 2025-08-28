/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useState, useEffect } from 'react';
import Checkbox from '../../../../common/components/forms/Checkbox';

function LeftPanelFeaturesList({
  categoryId,
  title = '',
  featureProducts = [],
  onFeatureSelect,
  selectedFeatures = [],
  matchedByCategory = false,
  searchTerm = '',
}) {
  const [open, setOpen] = useState(false);
  const [allSelected, setAllSelected] = useState(false);

  const viewFeatureProducts = () => {
    setOpen(!open);
  };

  // Handle individual feature selection
  const handleFeatureChange = (featureId, isChecked) => {
    if (onFeatureSelect) {
      onFeatureSelect(featureId, isChecked);
    }
  };

  // Handle "select all" checkbox for category
  const handleSelectAllFeatures = (isChecked) => {
    const allFeatureIds = featureProducts.map((feature) => feature.id);
    if (onFeatureSelect) {
      onFeatureSelect(allFeatureIds, isChecked, true);
    }
  };

  // Automatically open accordion if category matches search or if search is active
  useEffect(() => {
    if (
      matchedByCategory ||
      (searchTerm &&
        featureProducts.some((feature) =>
          feature.attributes.feature_name.toLowerCase().includes(searchTerm.toLowerCase())
        ))
    ) {
      setOpen(true);
    } else if (searchTerm === '') {
      // Keep current state when search is cleared
    } else {
      setOpen(false);
    }
  }, [searchTerm, matchedByCategory, featureProducts]);

  // Update "all selected" state when individual features change
  useEffect(() => {
    if (featureProducts.length > 0) {
      const categoryFeatureIds = featureProducts.map((feature) => feature.id);
      const allCategoryFeaturesSelected = categoryFeatureIds.every((id) =>
        selectedFeatures.includes(id)
      );
      setAllSelected(allCategoryFeaturesSelected);
    } else {
      setAllSelected(false);
    }
  }, [selectedFeatures, featureProducts]);

  return (
    <div>
      <div
        className="d-flex align-items-center justify-content-between py-3"
        style={{
          borderBottom: '1px solid #C3CEE9',
        }}
      >
        <div className="d-flex align-items-center gap-3">
          <div className="cursor-pointer" onClick={viewFeatureProducts}>
            {open ? (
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
            <h4 className="fs-13px fw-500 m-0 cursor-pointer" onClick={viewFeatureProducts}>
              {title}
            </h4>
          </div>
        </div>
        <div>
          <div>
            <Checkbox
              id={`category-${categoryId}`}
              checked={allSelected}
              onChange={(e) => handleSelectAllFeatures(e.target.checked)}
            />
          </div>
        </div>
      </div>
      <div className={`accdian-content ${open ? '' : 'd-none'}`}>
        {featureProducts?.length > 0 ? (
          <ul className="ps-0 m-0">
            {featureProducts.map((feature) => {
              const featureName = feature.attributes.feature_name;

              return (
                <li
                  key={feature.id}
                  className="px-4 py-3"
                  style={{
                    borderBottom: '1px solid #C3CEE9',
                  }}
                >
                  <Checkbox
                    id={`feature-${feature.id}`}
                    title={featureName}
                    checked={selectedFeatures.includes(feature.id)}
                    onChange={(e) => handleFeatureChange(feature.id, e.target.checked)}
                  />
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="px-4 py-3 text-center fs-13px">No features available</div>
        )}
      </div>
    </div>
  );
}

export default LeftPanelFeaturesList;
