/* eslint-disable function-paren-newline */
/* eslint-disable no-confusing-arrow */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState, useRef } from 'react';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import LeftPanelFeaturesList from './LeftPanelFeaturesList';
import LeftPanelPlansList from './LeftPanelPlansList';
import RightPanelSelectedFeatures from './RightPanelSelectedFeatures';
// import { featureCategories, featureProducts } from '../../data';
import { isFormFieldValid } from '../../../../common/helpers/utils';

function Step2PlanFeatures({ formik, catogoriesData, featuresData }) {
  // Basic state
  const [activeTab, setActiveTab] = useState('voice');
  const [activeSubTab, setActiveSubTab] = useState('features');
  const [searchTerm, setSearchTerm] = useState({
    featuresValue: '',
    selectedFeaturesValue: '',
    selectedPlanValue: '',
  });

  // Selection states
  const [leftPanelSelections, setLeftPanelSelections] = useState([]);
  const [rightPanelSelectionsFeatures, setRightPanelSelectionsFeatures] = useState([]);
  const [rightPanelSelectionsPlans, setRightPanelSelectionsPlans] = useState([]);

  // Feature transfer states
  const [transferredFeaturesTab, setTransferredFeaturesTab] = useState([]);
  const [transferredPlansTab, setTransferredPlansTab] = useState([]);
  const [processedFeatureData, setProcessedFeatureData] = useState([]);

  // UI control states
  const [resetSelection, setResetSelection] = useState(false);
  const [planFeaturesSelected, setPlanFeaturesSelected] = useState(false);

  // Refs
  const isInitialRender = useRef(true);
  const prevTransferredFeatures = useRef([]);

  // Computed values
  const transferredFeatures =
    activeSubTab === 'features' ? transferredFeaturesTab : transferredPlansTab;
  const rightPanelSelections =
    activeSubTab === 'features' ? rightPanelSelectionsFeatures : rightPanelSelectionsPlans;

  // Initialize processed feature data
  useEffect(() => {
    const processedData = catogoriesData?.map((category) => {
      const categoryId = parseInt(category.id, 10);
      const matchedFeatures = featuresData?.filter(
        (feature) => feature.attributes.feature_category_id === categoryId
      );
      return {
        ...category,
        attributes: {
          ...category.attributes,
          feature_products: matchedFeatures,
        },
      };
    });
    setProcessedFeatureData(processedData);
  }, []);

  // Handle tab switching - reset checkbox selection state
  useEffect(() => {
    setResetSelection(true);
    setPlanFeaturesSelected(false);
    const timeout = setTimeout(() => setResetSelection(false), 100);
    return () => clearTimeout(timeout);
  }, [activeSubTab]);

  // Update formik values when transferred features change
  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      prevTransferredFeatures.current = [...transferredFeaturesTab, ...transferredPlansTab];
      return;
    }

    const allTransferredFeatures = [
      ...new Set([...transferredFeaturesTab, ...transferredPlansTab]),
    ];
    const hasChanged =
      prevTransferredFeatures.current.length !== allTransferredFeatures.length ||
      !prevTransferredFeatures.current.every((id) => allTransferredFeatures.includes(id));

    if (hasChanged && formik?.setFieldValue) {
      prevTransferredFeatures.current = allTransferredFeatures;
      formik.setFieldValue('selectedFeatures', allTransferredFeatures);
    }
  }, [transferredFeaturesTab, transferredPlansTab, formik]);

  // Filter features based on search term
  const getFilteredFeatureData = () => {
    if (!searchTerm.featuresValue) return processedFeatureData;
    const searchValue = (searchTerm.featuresValue || '').toLowerCase();
    return processedFeatureData
      .map((category) => {
        const categoryNameMatches = (category.attributes.category_name || '')
          .toLowerCase()
          .includes(searchValue);
        const filteredFeatures = category.attributes.feature_products.filter((feature) =>
          (feature.attributes.feature_name || '').toLowerCase().includes(searchValue)
        );
        if (categoryNameMatches) {
          return {
            ...category,
            attributes: { ...category.attributes },
            matchedByCategory: true,
          };
        }
        return {
          ...category,
          attributes: {
            ...category.attributes,
            feature_products: filteredFeatures,
          },
        };
      })
      .filter(
        (category) => category.matchedByCategory || category.attributes.feature_products.length > 0
      );
  };

  // Filter transferred features based on search
  const getFilteredTransferredFeatures = () => {
    if (!searchTerm.selectedFeaturesValue) return transferredFeatures;
    const searchValue = (searchTerm.selectedFeaturesValue || '').toLowerCase();
    const allFeatures = transferredFeatures
      .map((featureId) => {
        const feature = featuresData?.find((f) => f.id === featureId);
        if (!feature) return null;
        const category = catogoriesData?.find(
          (cat) => cat.id === feature.attributes.feature_category_id.toString()
        );
        return { feature, category };
      })
      .filter(Boolean);
    return allFeatures
      .filter(
        ({ feature, category }) =>
          (feature.attributes.feature_name || '').toLowerCase().includes(searchValue) ||
          (category &&
            (category.attributes.category_name || '').toLowerCase().includes(searchValue))
      )
      .map(({ feature }) => feature.id);
  };

  // Handle selection in panels (both single and bulk)
  const handlePanelSelection = (featureId, isSelected, isBulk, isPanelLeft) => {
    let setSelectionState;
    if (isPanelLeft) {
      setSelectionState = setLeftPanelSelections;
    } else if (activeSubTab === 'features') {
      setSelectionState = setRightPanelSelectionsFeatures;
    } else {
      setSelectionState = setRightPanelSelectionsPlans;
    }

    if (isBulk && Array.isArray(featureId)) {
      setSelectionState((prev) =>
        isSelected
          ? [...new Set([...prev, ...featureId])]
          : prev.filter((id) => !featureId.includes(id))
      );
    } else {
      setSelectionState((prev) =>
        isSelected ? [...prev, featureId] : prev.filter((id) => id !== featureId)
      );
    }
  };

  // Combined handlers that call the generic handler
  const handleLeftPanelSelection = (featureId, isSelected, isBulk = false) => {
    handlePanelSelection(featureId, isSelected, isBulk, true);
  };

  const handleRightPanelSelection = (featureId, isSelected, isBulk = false) => {
    handlePanelSelection(featureId, isSelected, isBulk, false);
  };

  // Handle transferring features between panels
  const handleTransfer = (direction) => {
    const currentTransferredFeatures =
      activeSubTab === 'features' ? transferredFeaturesTab : transferredPlansTab;
    const setTransferredFeatures =
      activeSubTab === 'features' ? setTransferredFeaturesTab : setTransferredPlansTab;

    if (direction === 'right' && leftPanelSelections.length > 0) {
      const newTransferredFeatures = [
        ...new Set([...currentTransferredFeatures, ...leftPanelSelections]),
      ];
      setTransferredFeatures(newTransferredFeatures);
      setResetSelection(true);
      if (activeSubTab === 'plans') {
        setPlanFeaturesSelected(true);
      }
      setTimeout(() => setResetSelection(false), 100);
      setLeftPanelSelections([]);
    } else if (direction === 'left' && rightPanelSelections.length > 0) {
      const updatedTransferred = currentTransferredFeatures.filter(
        (id) => !rightPanelSelections.includes(id)
      );
      setTransferredFeatures(updatedTransferred);
      if (activeSubTab === 'features') {
        setRightPanelSelectionsFeatures([]);
      } else {
        setRightPanelSelectionsPlans([]);
      }
    }
  };

  // Handle search input changes
  const handleSearchChange = (field, value) => {
    setSearchTerm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Shared styles for containers
  const panelContainerStyle = {
    boxShadow: '0px 2px 4px 0px #0000001F',
    border: '1px solid rgba(84, 103, 133, 0.25)',
    height: '500px',
  };

  return (
    <div>
      {/* Main Tab Header */}
      <ul className="sub__stepper__main__tab__header d-flex gap-5 px-3 py-2 fs-13px fw-500 mb-4 ps-0 cursor-pointer">
        <li className={activeTab === 'voice' ? 'active' : ''} onClick={() => setActiveTab('voice')}>
          Comm Voice Features
        </li>
        <li
          className={`d-none ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          Comm Chat Features
        </li>
      </ul>

      {/* Voice Features Tab */}
      <div className={activeTab === 'voice' ? '' : 'd-none'}>
        <div className="d-flex flex-md-row flex-column">
          <div className="" style={{ flexBasis: 'calc(50% - 55px)' }}>
            <div className="p-4 pt-2 rounded overflow-hidden" style={panelContainerStyle}>
              <ul className="sub__stepper__inner__tab__header d-flex fs-13px fw-500 px-3 py-2 gap-5 ps-0 mb-3 cursor-pointer">
                <li
                  className={activeSubTab === 'features' ? 'active' : ''}
                  onClick={() => setActiveSubTab('features')}
                >
                  Features
                </li>
                <li
                  className={`${activeSubTab === 'plans' ? 'active' : ''}`}
                  onClick={() => setActiveSubTab('plans')}
                >
                  Plans
                </li>
              </ul>

              {/* Features SubTab Content */}
              <div className={activeSubTab === 'features' ? '' : 'd-none'}>
                {/* Search Bar for Features */}
                <div className="mb-3">
                  <SearchWithBorder
                    placeholderText="Search features or categories"
                    searchTerm={searchTerm.featuresValue}
                    onChange={(e) => handleSearchChange('featuresValue', e.target.value)}
                    id="search-feature"
                    clearBtn={() => handleSearchChange('featuresValue', '')}
                  />
                </div>

                {/* Features list */}
                <div
                  className="scroll-custom"
                  style={{
                    // height: 'calc(100% - 107px)',
                    height: 'calc(50vh - 107px)',
                    overflowY: 'scroll',
                  }}
                >
                  {getFilteredFeatureData().map((item) => (
                    <LeftPanelFeaturesList
                      key={item.id}
                      categoryId={item.id}
                      title={item?.attributes?.category_name}
                      featureProducts={item?.attributes?.feature_products}
                      onFeatureSelect={handleLeftPanelSelection}
                      selectedFeatures={leftPanelSelections}
                      matchedByCategory={item.matchedByCategory}
                      searchTerm={searchTerm.featuresValue}
                    />
                  ))}
                </div>
              </div>

              {/* Plans SubTab Content */}
              <div className={activeSubTab === 'plans' ? '' : 'd-none'}>
                <div className="mb-3">
                  <SearchWithBorder
                    placeholderText="Search plans"
                    searchTerm={searchTerm.selectedPlanValue}
                    id="selected-plan-left"
                    onChange={(e) => handleSearchChange('selectedPlanValue', e.target.value)}
                    clearBtn={() => handleSearchChange('selectedPlanValue', '')}
                  />
                </div>
                <LeftPanelPlansList
                  onPlanSelect={handleLeftPanelSelection}
                  searchTerm={searchTerm.selectedPlanValue}
                />
              </div>
            </div>
          </div>

          {/* Middle Transfer Buttons */}
          <div
            className="my-md-0 my-3 d-flex align-items-center justify-content-center"
            style={{ flexBasis: '110px' }}
          >
            <div className="d-flex align-items-center justify-content-center gap-3">
              {/* Transfer Left Button */}
              <button
                type="button"
                className={`rounded p-0 d-flex align-items-center justify-content-center ${
                  rightPanelSelections.length === 0 ? 'pe-none' : ''
                }`}
                style={{
                  width: '29px',
                  height: '29px',
                  backgroundColor: rightPanelSelections.length > 0 ? '#000000' : '#D2D7DF',
                }}
                onClick={() => handleTransfer('left')}
              >
                <img src="/sub-and-billing/arrow__left__white.svg" alt="Transfer left" />
              </button>
              {/* Transfer Right Button */}
              <button
                type="button"
                className={`rounded p-0 d-flex align-items-center justify-content-center ${
                  leftPanelSelections.length === 0 ? 'pe-none' : ''
                }`}
                style={{
                  width: '29px',
                  height: '29px',
                  backgroundColor: leftPanelSelections.length > 0 ? '#000000' : '#D2D7DF',
                }}
                onClick={() => handleTransfer('right')}
              >
                <img src="/sub-and-billing/arrow__right__white.svg" alt="Transfer right" />
              </button>
            </div>
          </div>

          {/* Right Panel */}
          <div className="" style={{ flexBasis: 'calc(50% - 55px)' }}>
            <div className="p-4 rounded" style={panelContainerStyle}>
              {/* Features Tab Content */}
              <div className={activeSubTab === 'features' ? '' : 'd-none'}>
                <h4 className="fs-13px fw-500 mb-4">Selected features</h4>
                <div className="mb-3">
                  <SearchWithBorder
                    placeholderText="Search features or categories"
                    searchTerm={searchTerm.selectedFeaturesValue}
                    id="selected-feature-right"
                    onChange={(e) => handleSearchChange('selectedFeaturesValue', e.target.value)}
                    clearBtn={() => handleSearchChange('selectedFeaturesValue', '')}
                  />
                </div>
                {transferredFeaturesTab.length === 0 ? (
                  <div className="d-flex align-items-center w-100" style={{ height: '375px' }}>
                    <div
                      className="p-3 w-100"
                      style={{ borderBottom: '1px solid #C3CEE9', borderTop: '1px solid #C3CEE9' }}
                    >
                      <p
                        className="fs-13px fw-normal m-0 text-center"
                        style={isFormFieldValid(formik, 'selectedFeatures') ? { color: 'red' } : {}}
                      >
                        No Feature Selected!
                      </p>
                    </div>
                  </div>
                ) : (
                  <RightPanelSelectedFeatures
                    selectedFeatures={getFilteredTransferredFeatures()}
                    featureCategories={processedFeatureData}
                    featureProducts={featuresData}
                    onFeatureDeselect={handleRightPanelSelection}
                    onFeatureSelect={handleRightPanelSelection}
                    searchTerm={searchTerm.selectedFeaturesValue}
                    resetSelection={resetSelection}
                    formik={formik}
                  />
                )}
              </div>

              {/* Plans Tab Content */}
              <div className={activeSubTab === 'plans' ? '' : 'd-none'}>
                <h4 className="fs-13px fw-500 mb-4">Selected features</h4>
                <div className="mb-3">
                  <SearchWithBorder
                    placeholderText="Search features or categories"
                    searchTerm={searchTerm.selectedFeaturesValue}
                    id="selected-plan-features-right"
                    onChange={(e) => handleSearchChange('selectedFeaturesValue', e.target.value)}
                    clearBtn={() => handleSearchChange('selectedFeaturesValue', '')}
                  />
                </div>
                {transferredPlansTab.length === 0 ? (
                  <div className="d-flex align-items-center w-100" style={{ height: '375px' }}>
                    <div
                      className="p-3 w-100"
                      style={{ borderBottom: '1px solid #C3CEE9', borderTop: '1px solid #C3CEE9' }}
                    >
                      <p
                        className="fs-13px fw-normal m-0 text-center"
                        style={isFormFieldValid(formik, 'selectedFeatures') ? { color: 'red' } : {}}
                      >
                        No Feature Selected!
                      </p>
                    </div>
                  </div>
                ) : (
                  <RightPanelSelectedFeatures
                    selectedFeatures={getFilteredTransferredFeatures()}
                    featureCategories={processedFeatureData}
                    featureProducts={featuresData}
                    onFeatureDeselect={handleRightPanelSelection}
                    onFeatureSelect={handleRightPanelSelection}
                    searchTerm={searchTerm.selectedFeaturesValue}
                    resetSelection={resetSelection}
                    fromPlan={planFeaturesSelected}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Step2PlanFeatures;
