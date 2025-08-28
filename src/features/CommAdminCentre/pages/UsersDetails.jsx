/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CommAdminCentre from '../components/layout/CommAdminCentre';
import GoBack from '../components/common/GoBack';
import UserDetailsCard from '../components/Users/UserDetailsCard';
import Licenses from '../components/Users/Licenses';
import {
  ActivateUser,
  DeactivateUser,
  DeleteUser,
  GetUserDetails,
} from '../../../common/api-collection/TenantAdmin/UserManagement';
import DeleteModal from '../../../common/components/modals/DeleteModal';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import CommonModal from '../../../common/components/modals/CommonModal';

function UsersDetails() {
  const params = useParams();
  const navigate = useNavigate('');

  const [noLicense, setNoLicense] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [userDetails, setUserDetails] = useState();
  const [isUpdatingUserState, setIsUpdatingUserState] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState({
    visible: false,
    id: '',
  });
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });
  const [changeUserState, setChangeUserState] = useState({
    id: '',
    isVisible: false,
    type: '',
  });

  const updateUserState = () => {
    setIsUpdatingUserState(true);
    if (changeUserState?.type === 'enable') {
      ActivateUser(changeUserState?.id)
        .then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'Activated!',
          });
          setRefresh(!refresh);
        })
        .catch(() => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Error while Activating user!',
          });
        })
        .finally(() => {
          setIsUpdatingUserState(false);
          setChangeUserState({
            id: '',
            isVisible: false,
            type: '',
          });
        });
    } else if (changeUserState?.type === 'disable') {
      DeactivateUser(changeUserState?.id)
        .then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'Deactivated!',
          });
          setRefresh(!refresh);
        })
        .catch(() => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Error while Deactivating user!',
          });
        })
        .finally(() => {
          setIsUpdatingUserState(false);
          setChangeUserState({
            id: '',
            isVisible: false,
            type: '',
          });
        });
    }
  };

  const callBackFromDeleteModal = () => {
    setIsDeleting(true);
    DeleteUser(showDeleteModal?.id)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'user deleted successfully!',
        });
        navigate('/comm-admin-centre/users');
      })
      .catch(() => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: 'Error while deleting user!',
        });
      })
      .finally(() => {
        setIsDeleting(false);
        setShowDeleteModal({
          visible: false,
          id: '',
        });
      });
  };

  useEffect(() => {
    GetUserDetails(params?.id)?.then((response) => {
      setUserDetails(response);
    });
  }, [refresh]);

  return (
    <>
      <CommAdminCentre>
        <div id="tabsItem" className="scrollbox w-100">
          <div className="scrollbox-content w-100 d-lg-flex flex-column gap-3 h-100">
            <div className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px">
              <div className="d-flex gap-2 align-items-center mb-22px">
                <div>
                  <GoBack />
                </div>
                <p className="text-primary fw-medium fs-14px mb-0">User details</p>
              </div>
              <UserDetailsCard
                userDetails={userDetails}
                setShowDeleteModal={setShowDeleteModal}
                setChangeUserState={setChangeUserState}
              />
              <ul className="nav nav-tabs mb-4 col-xl-8" id="myTab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link active"
                    id="all-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#all-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="all-tab-pane"
                    aria-selected="true"
                  >
                    Accounts
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="active-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#active-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="active-tab-pane"
                    aria-selected="false"
                  >
                    Profile
                  </button>
                </li>
              </ul>
              <div className="tab-content col-12 col-xl-8" id="myTabContent">
                <div
                  className="tab-pane fade show active"
                  id="all-tab-pane"
                  role="tabpanel"
                  aria-labelledby="all-tab"
                  tabIndex="0"
                >
                  <p className="text-secondary mb-4">
                    Below are the accounts in which this user associated
                  </p>
                  {/* {noLicense ? <NoLicense /> : null} */}
                  {!noLicense ? <Licenses /> : null}
                </div>
                <div
                  className="tab-pane fade"
                  id="active-tab-pane"
                  role="tabpanel"
                  aria-labelledby="active-tab"
                  tabIndex="0"
                >
                  <p className="text-secondary mb-4">
                    Below are the accounts in which this user associated
                  </p>
                  <p className="text-primary fw-medium fs-14px mb-2">Profile details</p>
                  <p className="text-secondary fs-14px">User profile informations</p>
                  <table className="table wrap-anywhere table-borderless w-100 mb-4">
                    <tbody>
                      <tr>
                        <td className="text-secondary">First name</td>
                        <td className="text-secondary">Last name</td>
                        <td className="text-secondary">Phone number</td>
                      </tr>
                      <tr>
                        <td className="text-secondary fw-medium">
                          {userDetails?.data?.attributes?.first_name}
                        </td>
                        <td className="text-secondary fw-medium">
                          {userDetails?.data?.attributes?.last_name}
                        </td>
                        <td className="text-secondary fw-medium">
                          {userDetails?.data?.attributes?.phone}
                        </td>
                      </tr>
                      <tr>
                        <td className="text-secondary">Email address</td>
                        <td className="text-secondary">Company</td>
                        <td className="text-secondary" />
                      </tr>
                      <tr>
                        <td className="text-secondary fw-medium">
                          {userDetails?.data?.attributes?.email}
                        </td>
                        <td className="text-secondary fw-medium"> </td>
                        <td className="text-secondary fw-medium" />
                      </tr>
                    </tbody>
                  </table>
                  <hr className="mb-4" />
                  <div className="custom-input-item form-check bg-ghost-white rounded border border-ghost-white d-flex gap-3 px-4 py-4">
                    <div>
                      <input
                        className="form-check-input ms-0"
                        style={{
                          backgroundImage: "url('/public/svg/icons/check-blue.svg')",
                        }}
                        type="radio"
                        name="flexRadioDefault"
                        id="flexRadioDefault2"
                        defaultChecked
                      />
                    </div>
                    <label
                      className="form-check-label d-flex flex-column"
                      htmlFor="flexRadioDefault2"
                    >
                      <span className="text-primary fw-medium d-flex gap-2 mb-2">
                        <img src="/public/svg/icons/badge.svg" alt="" /> Administrator
                      </span>
                      <span className="text-secondary mb-0">
                        You can create an Administrator only with a license. An Administrator has
                        all the Privileges of the Administrator Except the delete access of the
                        account and the Administrator
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CommAdminCentre>

      <DeleteModal
        isOpen={showDeleteModal?.visible}
        onClose={() => {
          setShowDeleteModal({
            visible: false,
            id: '',
          });
        }}
        callBack={callBackFromDeleteModal}
        text=" the user from the list."
        label="To confirm this action please type "
        action="“Delete”"
        isDeleting={isDeleting}
        setShowDeleteModal={setShowDeleteModal}
        btnLabel="Delete"
      />

      <CommonModal
        isVisible={changeUserState?.isVisible}
        title="Change User state"
        actionType={changeUserState?.type}
        text=" the user."
        label={`To confirm this action please type “${changeUserState?.type}”`}
        btnLabel={changeUserState?.type}
        onClose={() => {
          setChangeUserState({
            id: '',
            isVisible: false,
            type: '',
          });
        }}
        actionKey={changeUserState?.type}
        isProcessing={isUpdatingUserState}
        handleAction={() => {
          updateUserState();
        }}
      />
      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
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

export default UsersDetails;
