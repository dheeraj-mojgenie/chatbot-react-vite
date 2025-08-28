import React, { useEffect, useState } from 'react';

import GoBack from '../components/common/GoBack';
import AllUsersTab from '../components/Users/AllUsersTab';
import CommAdminCentre from '../components/layout/CommAdminCentre';
import DeleteModal from '../../../common/components/modals/DeleteModal';
import {
  ActivateUser,
  DeactivateUser,
  DeleteUser,
  ListUsers,
} from '../../../common/api-collection/TenantAdmin/UserManagement';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import CommonModal from '../../../common/components/modals/CommonModal';

function Users() {
  const [isUpdatingUserState, setIsUpdatingUserState] = useState(false);

  const [isUserListLoading, setIsUserListLoading] = useState(false);
  const [changeUserState, setChangeUserState] = useState({
    id: '',
    isVisible: false,
    type: '',
  });

  const [allUsersList, setAllllUsersList] = useState([]);
  const [allUsersListMeta, setAllUsersListMeta] = useState([]);
  const [page, setPage] = useState();
  const [showDeleteModal, setShowDeleteModal] = useState({
    visible: false,
    id: '',
  });

  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

  const [isDeleting, setIsDeleting] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handlePaginationFunction = (data) => {
    setPage(data);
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
        setRefresh(!refresh);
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

  useEffect(() => {
    setIsUserListLoading(true);
    ListUsers(page, activeTab, searchTerm)
      ?.then((response) => {
        setAllllUsersList(response?.data);
        setAllUsersListMeta(response?.meta);
        setPage(response?.meta?.pagination?.current_page);
      })
      .catch(() => {})
      .finally(() => {
        setIsUserListLoading(false);
      });
  }, [page, refresh, activeTab, searchTerm]);

  return (
    <>
      <CommAdminCentre>
        <div id="tabsItem" className="scrollbox w-100">
          <div className="scrollbox-content w-100 d-lg-flex flex-column gap-3 h-100">
            <div className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px">
              <div className="d-flex gap-2 align-items-center mb-2">
                <div>
                  <GoBack />
                </div>
                <p className="text-primary fs-16px mb-0">Users</p>
              </div>
              <p className="text-secondary mb-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean bibendum, magna nec
                vestibulum molestie, lectus neque vehicula enim,.
              </p>
              <hr className="my-4" />
              <p className="text-secondary fs-18px mb-4">Agents</p>
              <ul
                className="nav nav-tabs mb-4 flex-nowrap overflow-auto pb-1px"
                id="myTab"
                role="tablist"
              >
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link w-max-content pt-0 active"
                    id="all-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#all-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="all-tab-pane"
                    aria-selected="true"
                    onClick={() => {
                      setActiveTab('all');
                      setAllllUsersList([]);
                      setAllUsersListMeta([]);
                    }}
                  >
                    All users
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link w-max-content pt-0"
                    id="active-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#active-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="active-tab-pane"
                    aria-selected="false"
                    onClick={() => {
                      setActiveTab('active');
                      setAllllUsersList([]);
                      setAllUsersListMeta([]);
                    }}
                  >
                    Active users
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link w-max-content pt-0"
                    id="inactive-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#inactive-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="inactive-tab-pane"
                    aria-selected="false"
                    onClick={() => {
                      setActiveTab('inactive');
                      setAllllUsersList([]);
                      setAllUsersListMeta([]);
                    }}
                  >
                    Inactive users
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link w-max-content pt-0"
                    id="deleted-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#deleted-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="deleted-tab-pane"
                    aria-selected="false"
                    onClick={() => {
                      setActiveTab('deleted');
                      setAllllUsersList([]);
                      setAllUsersListMeta([]);
                    }}
                  >
                    Deleted users
                  </button>
                </li>
              </ul>
              <div className="tab-content" id="myTabContent">
                <div
                  className="tab-pane fade show active"
                  id="all-tab-pane"
                  role="tabpanel"
                  aria-labelledby="all-tab"
                  tabIndex="0"
                >
                  <AllUsersTab
                    allUsersList={allUsersList}
                    allUsersListMeta={allUsersListMeta}
                    handlePagination={handlePaginationFunction}
                    page={page}
                    setShowDeleteModal={setShowDeleteModal}
                    isUserListLoading={isUserListLoading}
                    setChangeUserState={setChangeUserState}
                    setSearchTerm={setSearchTerm}
                    searchTerm={searchTerm}
                  />
                </div>
                <div
                  className="tab-pane fade"
                  id="active-tab-pane"
                  role="tabpanel"
                  aria-labelledby="active-tab"
                  tabIndex="0"
                >
                  <AllUsersTab
                    allUsersList={allUsersList}
                    allUsersListMeta={allUsersListMeta}
                    handlePagination={handlePaginationFunction}
                    page={page}
                    setShowDeleteModal={setShowDeleteModal}
                    isUserListLoading={isUserListLoading}
                    setChangeUserState={setChangeUserState}
                    setSearchTerm={setSearchTerm}
                    searchTerm={searchTerm}
                  />
                </div>
                <div
                  className="tab-pane fade"
                  id="inactive-tab-pane"
                  role="tabpanel"
                  aria-labelledby="inactive-tab"
                  tabIndex="0"
                >
                  <AllUsersTab
                    allUsersList={allUsersList}
                    allUsersListMeta={allUsersListMeta}
                    handlePagination={handlePaginationFunction}
                    page={page}
                    setShowDeleteModal={setShowDeleteModal}
                    isUserListLoading={isUserListLoading}
                    setChangeUserState={setChangeUserState}
                    setSearchTerm={setSearchTerm}
                    searchTerm={searchTerm}
                  />
                </div>
                <div
                  className="tab-pane fade"
                  id="deleted-tab-pane"
                  role="tabpanel"
                  aria-labelledby="deleted-tab"
                  tabIndex="0"
                >
                  <AllUsersTab
                    allUsersList={allUsersList}
                    allUsersListMeta={allUsersListMeta}
                    handlePagination={handlePaginationFunction}
                    page={page}
                    setShowDeleteModal={setShowDeleteModal}
                    isUserListLoading={isUserListLoading}
                    setChangeUserState={() => {}}
                    setSearchTerm={setSearchTerm}
                    searchTerm={searchTerm}
                    type="delete"
                  />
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

export default Users;
