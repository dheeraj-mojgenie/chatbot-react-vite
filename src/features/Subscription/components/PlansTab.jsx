import React, { useEffect, useState } from 'react';
import SubscriptionPlanHeader from './SubscriptionPlanHeader';
import SubscriptionContentTableItems from './SubscriptionContentTableItems';
import useStore from '../store/store';
import Pagination from '../../CommVoice/components/pagination/Pagination';
import '../../../styles/scss/components/subscription/subscription-plan-tab.scss';
import {
  DeletePlanAndSubscription,
  DuplicatePlanAndSubscription,
  ListPaginatedPlanAndSubscription,
  ToggleActivationPlanAndSubscription,
} from '../../../common/api-collection/PlanAndSubscription';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import ActivatePlanModal from './ActivatePlanModal';
import DeactivatePlanModal from './DeactivatePlanModal';
import DuplicatePlanModal from './DuplicatePlanModal';
import DeletePlanModal from './DeletePlanModal';
import GetCountries from '../../../common/api-collection/Common/Countries';

function PlansTab() {
  const { show, setShow, setToastAction } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState();
  const [refresh, setRefresh] = useState(false);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [countries, setCountries] = useState();

  const [paginatedPlanAndSubscription, setPaginatedPlanAndSubscription] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
    included: [],
  });

  const [activeFilter, setActiveFilter] = useState({
    countryId: '',
    isEnabled: null,
  });

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    setPaginatedPlanAndSubscription({
      data: [],
      links: {},
      meta: {},
      isLoading: true,
      included: [],
    });

    ListPaginatedPlanAndSubscription(
      searchTerm,
      page,
      activeFilter?.countryId,
      activeFilter?.isEnabled
    )
      ?.then((response) => {
        setPaginatedPlanAndSubscription({
          data: response?.data || [],
          links: response?.links || {},
          meta: response?.meta || {},
          isLoading: false,
          included: response?.included || [],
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
  }, [activeFilter.countryId, activeFilter.isEnabled, refresh, page, searchTerm]);

  useEffect(() => {
    GetCountries().then((response) => {
      setCountries(response?.data);
    });
  }, []);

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

  return (
    <>
      <div className="col-lg-9 ps-md-1 subscription-right">
        <div
          className="p-4 bg-white rounded shadow-1 scroll-custom"
          style={{ height: 'calc(100vh - 146px)' }}
        >
          <div>
            <SubscriptionPlanHeader
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              countries={countries}
            />
          </div>
          <div>
            <div className="mt-3">
              <div>
                <div className="subscription__plan__content__item">
                  <div className="">
                    <div className="table-responsive">
                      <table width="100%" className="subscription__tontent__table">
                        <thead>
                          <tr>
                            <th className="fs-13px fw-500 p-3 ps-2 pb-2">Plan Id</th>
                            <th className="fs-13px fw-500 p-3 pb-2">Plan Name</th>
                            <th className="fs-13px fw-500 p-3 pb-2">Monthly Price</th>
                            <th className="fs-13px fw-500 p-3 pb-2">Subscribers</th>
                            <th className="fs-13px fw-500 p-3 pb-2">Status</th>
                            <th className="fs-13px fw-500 p-3 pb-2">Activate</th>
                            <th className="fs-13px fw-500 p-3 pb-2 pe-2" />
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedPlanAndSubscription.data?.length > 0 &&
                            paginatedPlanAndSubscription.data?.map((e, index) => (
                              <SubscriptionContentTableItems
                                key={index}
                                id={e?.id}
                                path={e?.path}
                                planId={e?.attributes?.plan_id}
                                name={e?.attributes?.name}
                                price={e?.attributes?.monthly_rent}
                                subscribers={e?.subscribers || 'View'}
                                status={e?.attributes?.is_enabled}
                                setShow={setShow}
                                ToggleActivationPlanAndSubscription={
                                  ToggleActivationPlanAndSubscription
                                }
                              />
                            ))}
                        </tbody>
                      </table>
                      {paginatedPlanAndSubscription?.isLoading && (
                        <div
                          style={{
                            width: '100%',
                            height: 'max-content',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            paddingTop: '10px',
                            paddingBottom: '20px',
                          }}
                        >
                          <SpinningLoader />
                        </div>
                      )}
                      {paginatedPlanAndSubscription?.data?.length === 0 &&
                        paginatedPlanAndSubscription?.isLoading === false && <NoMatchingRecords />}
                    </div>
                    <div className="mt-2">
                      {paginatedPlanAndSubscription?.meta?.pagination?.total > 0 && (
                        <Pagination
                          handlePagination={handlePaginationFunction}
                          count={paginatedPlanAndSubscription?.meta?.pagination?.count}
                          currentPage={paginatedPlanAndSubscription?.meta?.pagination?.current_page}
                          perPage={paginatedPlanAndSubscription?.meta?.pagination?.per_page}
                          totalPages={paginatedPlanAndSubscription?.meta?.pagination?.total_pages}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
    </>
  );
}

export default PlansTab;
