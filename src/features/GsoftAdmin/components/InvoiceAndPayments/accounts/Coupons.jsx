import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import {
  BulkDeleteCoupon,
  BulkEnableAndDesable,
  BulkExportCoupon,
  InvoiceCouponDetails,
  InvoiceCouponLists,
  InvoiceCreateCoupon,
  InvoiceDeleteCoupon,
  InvoiceUpdateCoupon,
} from '../../../../../common/api-collection/InvoiceTemplates';
import SearchWithBorder from '../../Common/SearchWithBorder';
import FilterCollapseCoupons from './coupons/FilterCollapseCoupons';
import CouponsTable from './coupons/CouponsTable';
import DeleteCouponModal from './coupons/DeleteCouponModal';
import AddAndEditCouponModal from './coupons/AddAndEditCouponModal';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import Pagination from '../../../../CommVoice/components/pagination/Pagination';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';

function Coupons({ setToastAction }) {
  const temp = [];
  const [showModal, setShowModal] = useState({ isVisible: false, type: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [refreshKey, setRefreshKey] = useState(false);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [invoiceCoupon, setInvoiceCoupon] = useState({
    data: [],
    isLoading: true,
  });
  const [activeFilter, setActiveFilter] = useState({
    startDate: null,
    endDate: null,
    status: null,
  });

  useEffect(() => {
    setInvoiceCoupon({
      data: [],
      meta: {},
      isLoading: true,
    });
    InvoiceCouponLists(
      searchTerm,
      page,
      activeFilter?.startDate,
      activeFilter?.endDate,
      activeFilter?.status?.value
    )?.then((response) => {
      setInvoiceCoupon({
        data: response?.data || [],
        isLoading: false,
        meta: response?.meta,
      });
    });
  }, [
    refreshKey,
    activeFilter?.startDate,
    activeFilter?.endDate,
    activeFilter?.status,
    searchTerm,
  ]);

  const handlePaginationFunction = (data) => {
    setPage(data);
  };

  const handleAddCoupon = (formik) => {
    setIsLoading(true);
    const data = {
      type: 'coupons',
      attributes: {
        name: formik?.values?.couponName,
        code: formik?.values?.couponCode,
        type: formik?.values?.discountType,
        discount: formik?.values?.discount,
        start_date: formik?.values?.startDate,
        end_date: formik?.values?.endDate,
        limit: formik?.values?.usePerCustomer,
        is_enabled: formik?.values?.enabled,
      },
    };
    InvoiceCreateCoupon(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully add coupon',
        });
        formik.resetForm();
        setRefreshKey((pre) => !pre);
        setIsLoading(false);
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
        setShowModal({ isVisible: false, type: '' });
        setIsLoading(false);
      });
  };

  const handleUpdateCoupon = (formik) => {
    setIsLoading(true);
    const data = {
      type: 'coupons',
      attributes: {
        id: parseInt(showModal?.id, 10),
        name: formik?.values?.couponName,
        code: formik?.values?.couponCode,
        type: formik?.values?.discountType,
        discount: formik?.values?.discount,
        start_date: formik?.values?.startDate,
        end_date: formik?.values?.endDate,
        limit: formik?.values?.usePerCustomer,
        is_enabled: formik?.values?.enabled,
      },
    };
    InvoiceUpdateCoupon(data, parseInt(showModal?.id, 10))
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully upadte data',
        });
        setRefreshKey((pre) => !pre);
        setIsLoading(false);
        formik.resetForm();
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
        setShowModal({ isVisible: false, type: '' });
        setIsLoading(false);
      });
  };

  const validate = (values) => {
    const errors = {};
    if (!values?.couponName) {
      errors.couponName = 'coupon name is required';
    }
    if (!values?.couponCode) {
      errors.couponCode = 'coupon code is required';
    }
    if (!values?.discount) {
      errors.discount = 'discount is required';
    }
    if (!values?.startDate) {
      errors.startDate = 'start date is required';
    }
    if (!values?.endDate) {
      errors.endDate = 'end date is required';
    }
    if (!values?.usePerCustomer) {
      errors.usePerCustomer = 'use per customer is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      couponName: '',
      couponCode: '',
      discountType: 'percentage',
      discount: '',
      startDate: '',
      endDate: '',
      usePerCustomer: '',
      enabled: false,
      couponIds: [],
    },
    validate,
    onSubmit: () => {
      if (showModal.type === 'edit-coupon-modal') {
        handleUpdateCoupon(formik);
      } else {
        handleAddCoupon(formik);
      }
    },
  });

  useEffect(() => {
    if (showModal?.id && showModal.type === 'edit-coupon-modal') {
      InvoiceCouponDetails(showModal?.id)
        .then((response) => {
          const couponData = response?.data?.attributes;

          formik.setValues({
            couponName: couponData?.name || '',
            couponCode: couponData?.code || '',
            discountType: couponData?.type ?? 'Percentage',
            discount: couponData?.discount || '',
            startDate: couponData?.start_date || '',
            endDate: couponData?.end_date || '',
            usePerCustomer: couponData?.limit || '',
            enabled: couponData?.is_enabled ?? false,
          });
        })
        .catch(() => {});
    }
  }, [showModal?.id]);

  const handleBatchIdSelection = (couponId) => {
    const index = formik?.values?.couponIds?.findIndex(
      (obj) => parseInt(obj.id, 10) === parseInt(couponId, 10)
    );
    if (index === -1) {
      const newArray = [...formik.values.couponIds];
      newArray.push({ type: 'coupon', id: parseInt(couponId, 10) });
      formik.setFieldValue('couponIds', newArray);
    } else {
      formik?.values?.couponIds?.splice(index, 1);
    }
  };

  const handleBulkEnabledDesabled = (status) => {
    setIsLoading(true);
    const couponIds = formik?.values?.couponIds?.map((item) => item.id);
    const data = {
      type: 'coupon',
      attributes: {
        id: couponIds,
        is_enabled: status,
      },
    };
    BulkEnableAndDesable(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `You have successfully ${status ? 'enable' : 'disable'} coupons`,
        });
        setRefreshKey((pre) => !pre);
        setIsLoading(false);
        formik.setFieldValue('couponIds', []);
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
        setShowModal({ isVisible: false, type: '' });
        setIsLoading(false);
      });
  };

  const handleBulkDelete = () => {
    setIsLoading(true);
    const couponIds = formik?.values?.couponIds?.map((item) => item.id);
    const data = {
      data: {
        type: 'coupons',
        attributes: {
          ids: couponIds,
        },
      },
    };
    BulkDeleteCoupon(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully delete coupons',
        });
        setRefreshKey((pre) => !pre);
        setIsLoading(false);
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
        setShowModal({ isVisible: false, type: '' });
        setIsLoading(false);
      });
  };

  const handleBulkExport = () => {
    setIsLoading(true);
    const couponIds = formik?.values?.couponIds?.map((item) => item.id);
    const data = {
      type: 'coupons',
      attributes: {
        format: 'csv',
        ids: couponIds,
      },
    };
    BulkExportCoupon(data)
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = 'Coupons.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        setIsLoading(false);
      })
      .finally(() => {
        setShowModal({ isVisible: false, type: '' });
        setIsLoading(false);
      });
  };

  const handleDelete = () => {
    setIsLoading(true);
    const data = {
      data: {
        type: 'invoice-sequence',
        attributes: {
          id: parseInt(showModal?.id, 10),
        },
      },
    };
    InvoiceDeleteCoupon(data, parseInt(showModal?.id, 10))
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully Delete data',
        });
        setRefreshKey((pre) => !pre);
        setIsLoading(false);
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
        setShowModal({ isVisible: false, type: '' });
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (isAllSelected) {
      invoiceCoupon?.data?.map((e) => {
        temp.push({ type: 'coupon', id: parseInt(e?.id, 10) });
        return null;
      });
      formik.setFieldValue('couponIds', temp);
    } else {
      formik.setFieldValue('couponIds', []);
    }
  }, [isAllSelected]);

  return (
    <>
      <div className="d-md-flex align-items-center justify-content-between mb-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link
              to="/gsoft-admin/invoice-and-payments-mobile-sidebar"
              className="boxed-icon d-lg-none"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="back" />
            </Link>
            <span>Coupons</span>
          </h4>
        </div>
        <div className="d-md-flex d-none  align-items-center gap-3 flex-wrap mt-md-0 mt-3">
          <div className="d-flex align-items-center gap-3 ">
            <div>
              <button
                type="button"
                className="filter__collapse__button"
                data-bs-toggle="collapse"
                data-bs-target="#filterCollapse"
                aria-expanded="false"
                aria-controls="filterCollapse"
              >
                <img src="/assets/black-filter.svg" alt="" />
              </button>
            </div>
            <div className="">
              <SearchWithBorder
                placeholderText="Search"
                searchTerm={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                }}
                clearBtn={(e) => setSearchTerm(e)}
              />
            </div>
          </div>

          <div>
            <a
              href="#/"
              className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  newCarrier"
              onClick={(e) => {
                e.preventDefault();
                setShowModal({
                  isVisible: true,
                  type: 'add-coupon-modal',
                });
              }}
            >
              Add Coupon
            </a>
          </div>
          <div>
            <button
              type="button"
              className="boxed-icon"
              style={{ height: '38px', width: '38px' }}
              onClick={handleBulkExport}
            >
              <img src="/gsoft-admin-invoice-and-payment/cloud.svg" alt="" />
            </button>
          </div>
          <div className="dropdown">
            <button
              type="button"
              className="button__white  button__equal__width"
              id="dropdownMenuButton"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <img src="/gsoft-admin-invoice-and-payment/3-dot-horizontal.svg" alt="" />
            </button>
            <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuButton">
              <li className="dropdown-submenu" id="enable-btn">
                <button
                  type="button"
                  className="dropdown-item px-3 py-2 dropdown-toggle"
                  onClick={() => handleBulkEnabledDesabled(true)}
                >
                  Enable
                </button>
              </li>
              <li className="dropdown-submenu" id="enable-btn">
                <button
                  type="button"
                  className="dropdown-item px-3 py-2 dropdown-toggle"
                  onClick={() => handleBulkEnabledDesabled(false)}
                >
                  Disable
                </button>
              </li>
              <li className="dropdown-submenu" id="delete-btn">
                <button
                  type="button"
                  className="dropdown-item px-3 py-2 dropdown-toggle"
                  onClick={handleBulkDelete}
                >
                  Delete
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="d-md-none d-block mt-3">
          <div className="d-flex gap-3">
            <div>
              <button
                type="button"
                className="filter__collapse__button"
                data-bs-toggle="collapse"
                data-bs-target="#filterCollapse"
                aria-expanded="false"
                aria-controls="filterCollapse"
              >
                <img src="/assets/black-filter.svg" alt="" />
              </button>
            </div>
            <div className="w-100">
              <SearchWithBorder
                placeholderText="Search"
                searchTerm={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                }}
                clearBtn={(e) => setSearchTerm(e)}
              />
            </div>
          </div>
          <div className="d-flex gap-3 mt-3">
            <div className="w-100">
              <a
                href="#/"
                className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  newCarrier d-block"
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal({
                    isVisible: true,
                    type: 'add-coupon-modal',
                  });
                }}
              >
                Add Coupon
              </a>
            </div>
            <div>
              <button
                type="button"
                className="boxed-icon"
                style={{ height: '38px', width: '38px' }}
                onClick={handleBulkExport}
              >
                <img src="/gsoft-admin-invoice-and-payment/cloud.svg" alt="" />
              </button>
            </div>
            <div>
              <div className="dropdown">
                <button
                  type="button"
                  className="button__white  button__equal__width"
                  id="dropdownMenuButton"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img src="/gsoft-admin-invoice-and-payment/3-dot-horizontal.svg" alt="" />
                </button>
                <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuButton">
                  <li className="dropdown-submenu" id="enable-btn">
                    <button
                      type="button"
                      className="dropdown-item px-3 py-2 dropdown-toggle"
                      onClick={() => handleBulkEnabledDesabled(true)}
                    >
                      Enable
                    </button>
                  </li>
                  <li className="dropdown-submenu" id="enable-btn">
                    <button
                      type="button"
                      className="dropdown-item px-3 py-2 dropdown-toggle"
                      onClick={() => handleBulkEnabledDesabled(false)}
                    >
                      Disable
                    </button>
                  </li>
                  <li className="dropdown-submenu" id="delete-btn">
                    <button
                      type="button"
                      className="dropdown-item px-3 py-2 dropdown-toggle"
                      onClick={handleBulkDelete}
                    >
                      Delete
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FilterCollapseCoupons id="filterCollapse" setActiveFilter={setActiveFilter} />

      <div className="mt-3">
        <CouponsTable
          data={invoiceCoupon?.data}
          formik={formik}
          setShowModal={setShowModal}
          isAllSelected={isAllSelected}
          setIsAllSelected={setIsAllSelected}
          handleBatchIdSelection={handleBatchIdSelection}
        />
      </div>
      {invoiceCoupon?.isLoading && (
        <div
          style={{
            width: '100%',
            height: 'max-content',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: '50px',
            paddingBottom: '20px',
          }}
        >
          <SpinningLoader />
        </div>
      )}
      {invoiceCoupon?.data?.length === 0 && !invoiceCoupon?.isLoading && (
        <NoMatchingRecords title="No data found" />
      )}
      {invoiceCoupon?.data?.length !== 0 && !invoiceCoupon?.isLoading && (
        <div className="mt-2">
          <Pagination
            handlePagination={handlePaginationFunction}
            count={invoiceCoupon?.meta?.pagination?.count}
            currentPage={invoiceCoupon?.meta?.pagination?.current_page}
            perPage={invoiceCoupon?.meta?.pagination?.per_page}
            totalPages={invoiceCoupon?.meta?.pagination?.total_pages}
          />
        </div>
      )}

      <DeleteCouponModal
        show={showModal.isVisible && showModal.type === 'delete-coupon-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        isLoading={isLoading}
        onActionKey={handleDelete}
      />
      <AddAndEditCouponModal
        show={
          showModal.isVisible &&
          (showModal.type === 'edit-coupon-modal' || showModal.type === 'add-coupon-modal')
        }
        isEdit={showModal.type === 'edit-coupon-modal'}
        onClose={() => setShowModal({ isVisible: false, type: '' })}
        formik={formik}
        isLoading={isLoading}
      />
    </>
  );
}

export default Coupons;
