import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DeleteLoginPolicy } from '../../../../common/api-collection/TenantAdmin/LoginPolicies';
import DeletePolicy from './DeletePolicy';

function AccountCustomPolicy({
  policyName,
  policyId,
  setLinkAccountOffCanvas,
  handleRefresh,
  setToastAction,
}) {
  const navigate = useNavigate();

  const [policyToDelete, setPolicyToDelete] = useState({
    isVisible: false,
    id: '',
    name: '',
  });

  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);

    DeleteLoginPolicy(policyToDelete?.id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Policy deleted successfully!',
        });
        handleRefresh();
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while deleting policy!',
        });
      })
      .finally(() => {
        setIsDeleting(false);
        setPolicyToDelete({ isVisible: false });
      });
  };

  return (
    <>
      <div className="mt-4">
        <p className="text-primary fw-medium fs-14px mb-3">Custom Policy</p>
        <div className="bg-white shadow-6 rounded p-3 p-md-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-4">
          <div className="d-flex align-items-center gap-4 w-100 w-md-auto">
            <div>
              <img width={41} height={41} src="/images/icons/custom-policy.png" alt="" />
            </div>
            <p className="text-primary fw-medium mb-0 d-flex d-lg-block flex-column flex-lg-row align-items-start align-items-lg-unset">
              <span>{policyName}</span>
              <button type="button" className="btn d-block d-lg-none text-blue-active p-0">
                Unlink policy
              </button>
            </p>
          </div>
          <div className="d-flex align-items-center ms-auto gap-2">
            <button
              type="button"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-title="Link accounts to custom policy"
              className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
              onClick={() => {
                setLinkAccountOffCanvas({
                  policyName,
                  currentPolicyId: parseInt(policyId, 10),
                  isVisible: true,
                });
              }}
            >
              <img width={20} height={20} src="/svg/icons/link.svg" alt="" />
            </button>
            <button
              type="button"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-title="Edit custom policy"
              className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
              onClick={() => {
                navigate(`/comm-admin-centre/edit-policy/${policyId}`);
              }}
            >
              <img width={16} height={16} src="/svg/icons/pencil-gray2.svg" alt="" />
            </button>
            <button
              type="button"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-title="Delete custom policy"
              className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
              onClick={() => {
                setPolicyToDelete({
                  isVisible: true,
                  id: policyId,
                  name: '',
                });
              }}
            >
              <img width={16} height={16} src="/svg/icons/trash-gray-2.svg" alt="" />
            </button>
          </div>
        </div>
      </div>

      <DeletePolicy
        isVisible={policyToDelete?.isVisible}
        name={policyToDelete?.name}
        id={policyToDelete?.id}
        handleDelete={handleDelete}
        isDeleting={isDeleting}
        setPolicyToDelete={setPolicyToDelete}
      />

      {/* {toastAction.type === 'success' ? (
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
      )} */}
    </>
  );
}

export default AccountCustomPolicy;
