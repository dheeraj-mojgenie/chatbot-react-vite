/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable no-param-reassign */
/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import CheckboxSlider from '../../../common/components/forms/CheckboxSlider';
import SubscriptionSubhead from '../components/SubscriptionSubhead';
import DeletePlanModal from '../components/DeletePlanModal';
import AccodianOne from '../components/AccodianOne';
import ColumnThree from '../components/ColumnThree';
import ColumnTwo from '../components/ColumnTwo';
import ColumnOne from '../components/ColumnOne';
import Layout from '../../../common/layout';
import useStore from '../store/store';
import DuplicatePlanModal from '../components/DuplicatePlanModal';
import {
  DeletePlanAndSubscription,
  DuplicatePlanAndSubscription,
  FeatureAll,
  FeatureCatogoriesAll,
  GetPlanAndSubscriptionDetails,
  ToggleActivationPlanAndSubscription,
} from '../../../common/api-collection/PlanAndSubscription';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import ActivatePlanModal from '../components/ActivatePlanModal';
import DeactivatePlanModal from '../components/DeactivatePlanModal';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import GetCountries from '../../../common/api-collection/Common/Countries';
import '../../../styles/scss/pages/subscription/subscription.scss';
import '../../../styles/scss/pages/subscription/plan-detail.scss';

function PlansBilling() {
  const navigate = useNavigate();
  const params = useParams();
  const { show, setShow, toastAction, setToastAction } = useStore();
  const [planData, setPlanData] = useState();
  const [activeAccodian, setActiveAccodian] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [refresh, setRefresh] = useState(false);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [countries, setCountries] = useState([]);
  const [catogories, setCatogories] = useState([]);
  const [features, setFeatures] = useState([]);
  const [productIds, setProductIds] = useState([]);

  function extractFeatureAndProductIds(categories, featuress) {
    // Create a new array with enhanced category objects
    const combinedArray = categories.map((category) => ({
      ...category,
      featuress: [],
    }));

    // Map features to their respective categories
    featuress.forEach((feature) => {
      const featureCategoryId = feature.attributes.feature_category_id;

      // Find the matching category index
      const categoryIndex = combinedArray.findIndex(
        (category) => parseInt(category.id, 10) === featureCategoryId
      );

      // If a matching category is found, add the feature to its features array
      if (categoryIndex !== -1) {
        combinedArray[categoryIndex].featuress.push(feature);
      }
    });

    return combinedArray;
  }

  useEffect(() => {
    if (params?.id) {
      GetPlanAndSubscriptionDetails(params?.id)?.then((response) => {
        const normalizedData = normalize(response);
        setPlanData(normalizedData?.plans[params?.id]?.attributes);
        setProductIds(
          extractFeatureAndProductIds(
            response?.data?.relationships?.products?.data,
            response?.included
          )
        );
      });
    }
  }, [params?.id, refresh]);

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
  }, [params?.id]);

  function combineFeatureCategories(categories, featuresItems) {
    const combinedArray = JSON.parse(JSON.stringify(categories));
    combinedArray.forEach((category) => {
      category.features = [];
    });
    const categoryMap = {};
    combinedArray.forEach((category) => {
      categoryMap[category.id] = category;
    });
    featuresItems.forEach((feature) => {
      const categoryId = String(feature.attributes.feature_category_id);
      if (categoryMap[categoryId]) {
        const featureCopy = JSON.parse(JSON.stringify(feature));
        categoryMap[categoryId].features.push(featureCopy);
      }
    });

    return combinedArray;
  }

  const handleToggleActivationPlanAndSubscription = () => {
    setDataSubmitting(true);
    const data = {
      type: 'Plans',
      attributes: {
        id: show?.planId,
        is_enabled: show?.status,
      },
    };

    ToggleActivationPlanAndSubscription(data, show?.planId)
      ?.then(() => {
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
        setRefresh(!refresh);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Plan has been activated',
        });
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
  };

  const handleToggleDeActivationPlanAndSubscription = () => {
    setDataSubmitting(true);
    const data = {
      type: 'Plans',
      attributes: {
        id: show?.planId,
        is_enabled: show?.status,
      },
    };

    ToggleActivationPlanAndSubscription(data, show?.planId)
      ?.then(() => {
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
        setRefresh(!refresh);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Plan has been deactivated',
        });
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
  };

  const handleDuplicatePlanAndSubscription = () => {
    setDataSubmitting(true);
    const data = {
      type: 'plans',
      attributes: {
        id: show?.planId,
      },
    };

    DuplicatePlanAndSubscription(data, show?.planId)
      ?.then(() => {
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
        setRefresh(!refresh);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Plan has been duplicated',
        });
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
  };

  const handleDeletePlanAndSubscription = () => {
    setDataSubmitting(true);
    const data = {
      data: {
        type: 'plans',
        attributes: {
          id: parseInt(show?.planId, 10),
        },
      },
    };

    DeletePlanAndSubscription(data, show?.planId)
      ?.then(() => {
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
        setRefresh(!refresh);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Plan has been deleted.',
        });
        navigate(-1);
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
  };

  const filterCategoryBySearchTerm = (categories = []) => {
    if (!searchTerm) return categories;
    const lowerSearch = searchTerm.toLowerCase();
    return categories
      .map((cat) => {
        const categoryName = cat?.attributes?.category_name?.toLowerCase() || '';
        const categoryMatch = categoryName.includes(lowerSearch);
        const matchingFeatures = (cat.features || []).filter((feature) =>
          feature?.attributes?.feature_name?.toLowerCase()?.includes(lowerSearch)
        );
        if (categoryMatch || matchingFeatures.length > 0) {
          return {
            ...cat,
            features: categoryMatch ? cat.features : matchingFeatures,
          };
        }
        return null;
      })
      .filter(Boolean);
  };

  const filterFeatures = filterCategoryBySearchTerm(combineFeatureCategories(catogories, features));

  return (
    <>
      <Layout
        title="Gsoft Admin"
        headerTitle="Settings"
        favIcon="/assets/favIcons/favicon-admin.ico"
        sideNavIcon="/assets/sidenav/admin-image.svg"
        active="/app/comm-telephony/plans-billing/subscription/plan-details"
      >
        <div className="wrapper p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit-sub pt-0px">
          <SubscriptionSubhead />
          <div
            className="p-4 bg-white rounded shadow-1 scroll-custom"
            style={{ height: 'calc(100vh - 142px)' }}
          >
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-3">
                <div>
                  <button
                    type="button"
                    className="d-flex align-items-center justify-content-center p-0 bg-transperent border-0 rounded bg-black-hover plan__detail__back__btn left-widget"
                    onClick={() => {
                      navigate('/comm-telephony/plans-billing/subscription/#plans');
                    }}
                  >
                    <a
                      href="/#"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <img src="/assets/leftback.svg" alt="" />
                    </a>
                  </button>
                </div>
                <div>
                  <h4 className="fs-15px m-0 fw-500">{planData?.planId}</h4>
                </div>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div>
                  <CheckboxSlider
                    id="detail_checkbox"
                    checked={planData?.isEnabled}
                    onClick={() => {
                      setShow({
                        type: planData?.isEnabled ? 'disable-plan' : 'activate-plan',
                        isVisible: true,
                        planId: params?.id,
                        planName: planData?.name,
                        status: !planData?.isEnabled,
                      });
                    }}
                  />
                </div>
                <div>
                  <p className="fs-13px m-0 fw-normal">Activate</p>
                </div>
                <div>
                  <div className="dropdown d-flex justify-content-end">
                    <span
                      className="cursor-pointer d-flex justify-content-center me-n2"
                      style={{ width: '25px' }}
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img src="/assets/3dod-horizondal.svg" alt="" />
                    </span>
                    <ul className="dropdown-menu p-2">
                      <li>
                        <span
                          className="dropdown-item p-2 cursor-pointer"
                          onClick={() => {
                            setShow({
                              isVisible: true,
                              type: 'duplicate-plans',
                              planId: params?.id,
                            });
                          }}
                        >
                          Duplicate
                        </span>
                      </li>
                      <li>
                        <Link
                          to={`/comm-telephony/plans-billing/subscription/edit-new-plan/${params?.id}`}
                          className="dropdown-item p-2 cursor-pointer"
                          style={
                            planData?.isEnabled ? { pointerEvents: 'none', opacity: '.6' } : {}
                          }
                        >
                          Edit
                        </Link>
                      </li>
                      <li>
                        <span
                          className="dropdown-item p-2 cursor-pointer"
                          style={
                            planData?.isEnabled ? { pointerEvents: 'none', opacity: '.6' } : {}
                          }
                          onClick={() => {
                            setShow({
                              type: 'delete-plans',
                              isVisible: true,
                              planId: params?.id,
                              planName: planData?.name,
                            });
                          }}
                        >
                          Delete
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded shadow-1 border mt-3 p-30px">
              <div className="row">
                <div className="col-lg-4 col-md-6">
                  <ColumnOne planData={planData} productIds={productIds} />
                </div>
                <div className="col-lg-4 col-md-6 mt-md-0 mt-3">
                  <ColumnTwo planData={planData} countries={countries} />
                </div>
                <div className="col-lg-4 col-md-12 mt-md-0 mt-3">
                  <ColumnThree planData={planData} />
                </div>
              </div>
            </div>
            <div className="d-flex align-items-center justify-content-between py-3">
              <div>
                <h4 className="fs-14px fw-500 m-0">Plan Features</h4>
              </div>
              <div>
                <div style={{ width: '250px' }}>
                  <SearchWithBorder
                    placeholderText="Search"
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                    }}
                    clearBtn={() => {
                      setSearchTerm('');
                    }}
                    searchTerm={searchTerm || ''}
                  />
                </div>
              </div>
            </div>
            <div>
              {filterFeatures?.map((item, index) => (
                <AccodianOne
                  key={index}
                  features={item}
                  index={index + 1}
                  activeAccodian={activeAccodian}
                  setActiveAccodian={setActiveAccodian}
                />
              ))}
              {filterFeatures?.length === 0 && <NoMatchingRecords />}
            </div>
          </div>
        </div>
      </Layout>

      <ActivatePlanModal
        show={show.isVisible && show.type === 'activate-plan'}
        planName={show?.planName}
        onActionKey={handleToggleActivationPlanAndSubscription}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({
            isVisible: false,
            type: '',
          });
        }}
      />

      <DeactivatePlanModal
        show={show.isVisible && show.type === 'disable-plan'}
        planName={show?.planName}
        onActionKey={handleToggleDeActivationPlanAndSubscription}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({
            isVisible: false,
            type: '',
          });
        }}
      />

      <DuplicatePlanModal
        show={show.isVisible && show.type === 'duplicate-plans'}
        planName={show?.planName}
        onActionKey={handleDuplicatePlanAndSubscription}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({
            isVisible: false,
            type: '',
          });
        }}
      />

      <DeletePlanModal
        show={show.isVisible && show.type === 'delete-plans'}
        planName={show?.planName}
        onActionKey={handleDeletePlanAndSubscription}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({
            isVisible: false,
            type: '',
          });
        }}
      />

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="smsSendButtonMsg"
          onClose={() => {
            setToastAction({ isVisible: false });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </>
  );
}

export default PlansBilling;
