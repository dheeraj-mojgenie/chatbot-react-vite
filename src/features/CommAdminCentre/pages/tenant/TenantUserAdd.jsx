import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import countryCodes from 'country-codes-list';
import TenantSubLayout from '../../components/tenant/TenantSubLayout';
import AddUserForm from '../../components/tenant/AddUserForm';
import UserCreatedModal from '../../components/tenant/modal/UserCreatedModal';
import useStore from '../../store';
import {
  TenantAllLists,
  TenantUserCreating,
  TenantUsersDetailsLists,
} from '../../../../common/api-collection/TenantAdmin/Tenant';
import { ListRoles } from '../../../../common/api-collection/RolesAndPermissions';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';

function TenantUserAdd() {
  const { toastAction, setToastAction } = useStore();
  const { id } = useParams();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [userTypes, setUserTypes] = useState([]);
  const [tenantList, setTenantList] = useState([]);
  const [tenantUserDetails, setTenantUserDetails] = useState({
    data: {},
    isLoading: false,
  });
  const countryCodeListData = countryCodes.customList('countryCode', '+{countryCallingCode}');

  useEffect(() => {
    ListRoles()?.then((response) => {
      setUserTypes(response.data);
    });
    TenantAllLists()?.then((response) => {
      setTenantList(response.data);
    });
  }, []);

  const handleCommonApiCall = async ({
    apiCall,
    data,
    itemId,
    onSuccess = () => {},
    onError = () => {},
    successMessage = 'Action completed successfully',
    formik,
  }) => {
    try {
      setIsLoading(true);
      await apiCall(data, itemId);
      setToastAction({
        isVisible: true,
        type: 'success',
        message: successMessage,
      });
      setIsModalOpen({ isVisible: false, type: '' });
      formik?.resetForm();
      onSuccess();
      setIsLoading(false);
    } catch (error) {
      const status = error?.response?.status;
      const fallbackMessage = 'Something went wrong!';
      const errorMessage = error?.response?.data?.message || fallbackMessage;

      setToastAction({
        isVisible: true,
        type: 'failed',
        message: status === 500 || status === 404 ? fallbackMessage : errorMessage,
      });

      onError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTenantAdding = (values) => {
    setIsLoading(true);
    const data = {
      type: 'users',
      attributes: {
        first_name: values?.firstName,
        last_name: values?.lastName,
        email: values?.email,
        phone: values?.phone,
        timezone: 'Asia/Kolkata',
        organization_id: parseInt(values?.tenant, 10),
        product_ids: values?.products || [],
      },
      relationships: {
        role: {
          data: {
            type: 'acl_roles',
            id: parseInt(values?.role, 10),
          },
        },
      },
    };
    handleCommonApiCall({
      apiCall: TenantUserCreating,
      data,
      itemId: '',
      successMessage: 'Tenant User created!',
      onSuccess: () => {
        setIsModalOpen({ isVisible: true, type: 'user-created' });
        navigate(-1);
      },
    });
  };

  const handleTenantUpdating = (values) => {
    setIsLoading(true);
    const data = {
      type: 'users',
      id: 29,
      attributes: {
        first_name: values?.firstName,
        last_name: values?.lastName,
        email: values?.email,
        phone: values?.phone,
        timezone: 'Asia/Kolkata',
        organization_id: parseInt(values?.tenant, 10),
        product_ids: values?.products || [],
      },
      relationships: {
        role: {
          data: {
            type: 'acl_roles',
            id: parseInt(values?.role, 10),
          },
        },
      },
    };

    handleCommonApiCall({
      apiCall: TenantUserCreating,
      data,
      itemId: '',
      successMessage: 'Tenant User created!',
      onSuccess: () => {
        setIsModalOpen({ isVisible: true, type: 'user-created' });
        navigate(-1);
      },
    });
  };

  const validate = (values) => {
    const errors = {};

    if (!values.firstName) {
      errors.firstName = 'First name is required';
    }

    if (!values.lastName) {
      errors.lastName = 'Last name is required';
    }

    if (!values.email) {
      errors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
      errors.email = 'Invalid email format';
    }

    if (!values.phone || values.phone === '+91') {
      errors.adminPhone = { number: 'Phone number is required' };
    } else {
      const phoneStr = values.phone.toString().trim();
      if (!phoneStr.startsWith('+91')) {
        errors.adminPhone = {
          number: 'Phone number must start with +91',
        };
      } else if (!/^\+91\d{10}$/.test(phoneStr)) {
        errors.phone = 'Phone number must be +91 followed by exactly 10 digits';
      }
    }

    if (!values.role || values.role === '') {
      errors.role = 'User type is required';
    }

    if (!values.tenant || values.tenant === '') {
      errors.tenant = 'Tenant is required';
    }

    if (!values.products || values.products.length < 1) {
      errors.products = 'Please select at least one product';
    }

    if (values.terms === false) {
      errors.terms = 'You must agree to the terms and conditions';
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: '',
      tenant: '',
      products: [],
      terms: false,
    },
    validate,
    onSubmit: (values) => {
      if (id) {
        handleTenantUpdating(values);
      } else {
        handleTenantAdding(values);
      }
    },
  });

  useEffect(() => {
    if (!id) return;
    setTenantUserDetails({
      ...tenantUserDetails,
      isLoading: true,
    });
    TenantUsersDetailsLists(id)?.then((response) => {
      setTenantUserDetails({
        data: response || {},
        isLoading: false,
      });
    });
  }, [id]);

  useEffect(() => {
    if (id && tenantUserDetails) {
      formik.setValues({
        firstName: tenantUserDetails?.data?.first_name || '',
        lastName: tenantUserDetails?.data?.last_name || '',
        email: tenantUserDetails?.data?.email || '',
        phone: tenantUserDetails?.data?.phone || '',
        role: parseInt(tenantUserDetails?.data?.roles_without_organization?.[0]?.id, 10) || '',
        tenant: parseInt(tenantUserDetails?.data?.organization?.id, 10) || '',
        products: [1] || [],
        terms: !!id,
      });
    }
  }, [tenantUserDetails]);

  return (
    <TenantSubLayout>
      <div
        className="bg-white rounded shadow-1 p-4 scroll-custom"
        style={{ height: 'calc(100vh - 142px)' }}
      >
        <div className="d-flex align-items-center gap-2 mb-4">
          <div>
            <a
              href="/comm-admin-centre/tenant#users"
              className="boxed-icon-grey"
              onClick={(e) => {
                e.preventDefault();
                navigate(-1);
              }}
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </a>
          </div>
          <div>
            <h4 className="fs-15px m-0 fw-500">{id ? 'Edit' : 'Add'} User </h4>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div>
                <h4 className="fs-14px fw-500 mb-4">User Details</h4>
                <AddUserForm
                  formik={formik}
                  pageType={id ? 'Edit' : 'Add'}
                  countryCodes={countryCodeListData}
                  userTypes={userTypes}
                  tenantList={tenantList}
                  isLoading={isLoading}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <UserCreatedModal
        isVisible={isModalOpen.isVisible && isModalOpen.type === 'user-created'}
        onClose={() => setIsModalOpen({ isVisible: false, type: '' })}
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
    </TenantSubLayout>
  );
}

export default TenantUserAdd;
