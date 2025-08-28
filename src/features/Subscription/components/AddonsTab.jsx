/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import CreditPack from './CreditPack';
import useStore from '../store/store';
import AddAndEditCreditPackModal from './AddAndEditCreditPackModal';
import {
  AddCreditPack,
  DeleteAddOns,
  ListPaginatedAddOns,
  ToggleActivationAddOns,
  UpdateCreditPack,
} from '../../../common/api-collection/PlanAndSubscription';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import EnableCreditPackModal from './EnableCreditPackModal';
import DisablePackModal from './DisablePackModal';
import DeleteCreditpackModal from './DeleteCreditpackModal';

function AddonsTab() {
  const { show, setShow, setToastAction } = useStore();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState({
    countryId: '',
    isEnabled: false,
  });
  const [refresh, setRefresh] = useState(false);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [paginatedAddOns, setPaginatedAddOns] = useState({
    data: [],
    links: {},
    meta: {},
    isLoading: false,
    included: [],
  });

  useEffect(() => {
    setPaginatedAddOns({
      data: [],
      links: {},
      meta: {},
      isLoading: true,
      included: [],
    });

    ListPaginatedAddOns(searchTerm, activeFilter?.countryId, activeFilter?.isEnabled)
      ?.then((response) => {
        setPaginatedAddOns({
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
  }, [activeFilter.countryId, activeFilter.isEnabled, searchTerm, refresh]);

  const handleToggleActivationAddOns = () => {
    setDataSubmitting(true);
    const data = {
      type: 'credit-packs',
      attributes: {
        id: parseInt(show?.planId, 10),
        is_enabled: show?.status,
      },
    };

    ToggleActivationAddOns(data, show?.planId)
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

  const handleToggleDeActivationAddOns = () => {
    setDataSubmitting(true);
    const data = {
      type: 'credit-packs',
      attributes: {
        id: parseInt(show?.planId, 10),
        is_enabled: show?.status,
      },
    };

    ToggleActivationAddOns(data, show?.planId)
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

  const handleDeleteAddOns = () => {
    setDataSubmitting(true);
    const data = {
      data: {
        type: 'credit-packs',
        attributes: {
          id: parseInt(show?.planId, 10),
        },
      },
    };

    DeleteAddOns(data, show?.planId)
      ?.then(() => {
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
        setRefresh(!refresh);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Credit pack deleted',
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

  const handleAddCreditPack = (formik) => {
    setDataSubmitting(true);
    const data = {
      type: 'credit-packs',
      attributes: {
        credit: parseInt(formik?.values?.creditPrice, 10),
        is_enabled: formik?.values?.isActive,
      },
    };

    AddCreditPack(data)
      ?.then(() => {
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
        setRefresh(!refresh);
        formik?.resetForm();
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Credit pack added successfully',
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

  const handleEditCreditPack = (formik) => {
    setDataSubmitting(true);
    const data = {
      id: parseInt(show?.id, 10),
      type: 'credit-packs',
      attributes: {
        credit: parseInt(formik?.values?.creditPrice, 10),
        is_enabled: formik?.values?.isActive,
      },
    };

    UpdateCreditPack(data, show?.id)
      ?.then(() => {
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
        setRefresh(!refresh);
        formik?.resetForm();
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Credit pack updated',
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

  const validate = (data) => {
    const errors = {};
    if (data.productIds.length === 0) {
      errors.productIds = 'products is required';
    }
    if (!data.creditPrice) {
      errors.creditPrice = 'credit is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      productIds: [],
      creditPrice: '',
      isActive: false,
    },
    validate,
    onSubmit: () => {
      if (show.type === 'add-credit-pack') {
        handleAddCreditPack(formik);
      }
      if (show.type === 'edit-add-ons') {
        handleEditCreditPack(formik);
      }
    },
  });

  // useEffect(() => {
  //   GetCountries().then((response) => {
  //     setCountries(response?.data);
  //   });
  // }, []);

  // const transformCountries = (data) => {
  //   const result = [{ id: 0, label: 'Default', value: '' }];
  //   data?.forEach((item, index) => {
  //     result.push({
  //       id: index + 1,
  //       label: item.attributes.name,
  //       value: Number(item.id),
  //     });
  //   });

  //   return result;
  // };

  return (
    <>
      <div className="col-lg-9 ps-md-1 subscription-right">
        <div
          className="bg-white shadow-1 rounded scroll-custom p-lg-4 px-3 py-3 addons__outer"
          style={{ height: 'calc(100vh - 146px)' }}
        >
          <h4 className="fs-15px fw-500 d-none d-lg-block">Add Ons</h4>
          <h4
            className="fs-15px fw-500 mb-3 d-flex align-items-center gap-2 d-block d-lg-none cursor-pointer"
            onClick={() => {
              navigate('/comm-telephony/plans-billing/subscription');
            }}
          >
            <img
              src="/assets/mobile-back.svg"
              alt=""
              className="subscription__back__btn d-block d-lg-none"
            />
            <span>Add Ons</span>
          </h4>
          <div className="d-flex flex-lg-row flex-column-reverse align-items-lg-center justify-content-lg-between gap-3 mt-3">
            <div className="d-flex flex-lg-row flex-column align-items-lg-center gap-3">
              {/* <div style={{ minWidth: '90px' }}>
                <Selectbox
                  options={transformCountries(countries)}
                  onSelect={(item) => {
                    setActiveFilter({ ...activeFilter, countryId: item.value });
                  }}
                  selectedValue={activeFilter?.countryId || ''}
                />{' '}
              </div> */}
              <div>
                <button
                  type="button"
                  className="button__black__large px-3 fs-13px w-100"
                  onClick={() => {
                    setShow({ isVisible: true, type: 'add-credit-pack' });
                  }}
                >
                  Create
                </button>
              </div>
            </div>
            <div>
              <SearchWithBorder
                placeholderText="Search Batch"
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
          <div className="mt-3">
            <h4 className="fs-13px fw-500 mb-3 pt-3">Credit Packs</h4>
            <div className="row">
              {paginatedAddOns.data?.map((e) => (
                <div className="col-lg-4 col-sm-6 mb-3" key={e.id}>
                  <div>
                    <CreditPack
                      packId={e.id}
                      credit={e.attributes?.credit}
                      setShow={setShow}
                      active={e.attributes?.is_enabled}
                      formik={formik}
                    />
                  </div>
                </div>
              ))}
            </div>
            {paginatedAddOns?.isLoading && (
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
            {paginatedAddOns?.data?.length === 0 && paginatedAddOns?.isLoading === false && (
              <NoMatchingRecords />
            )}
          </div>
        </div>
      </div>

      <EnableCreditPackModal
        show={show.isVisible && show.type === 'enable-add-ons'}
        planName={show?.planName}
        onActionKey={handleToggleActivationAddOns}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({
            isVisible: false,
            type: '',
          });
        }}
      />

      <DisablePackModal
        show={show.isVisible && show.type === 'disable-add-ons'}
        planName={show?.planName}
        onActionKey={handleToggleDeActivationAddOns}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({
            isVisible: false,
            type: '',
          });
        }}
      />

      <DeleteCreditpackModal
        show={show.isVisible && show.type === 'delete-add-ons'}
        planName={show?.planName}
        onActionKey={handleDeleteAddOns}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({
            isVisible: false,
            type: '',
          });
        }}
      />

      <AddAndEditCreditPackModal
        show={
          (show.isVisible && show.type === 'add-credit-pack') ||
          (show.isVisible && show.type === 'edit-add-ons')
        }
        type={show.type === 'edit-add-ons' ? 'Edit' : 'Add'}
        formik={formik}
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

export default AddonsTab;
