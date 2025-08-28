/* eslint-disable no-unused-expressions */
/* eslint-disable array-callback-return */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import normalize from 'json-api-normalizer';

import PolicyViewAccordion from './PolicyViewAccordion';
import '../../../../styles/formvalidation.css';
import CustomPolicyItem from './CustomPolicyItem';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import {
  DeleteLoginPolicy,
  ListLoginPolicies,
  UnlinkAccountFromLoginPolicy,
} from '../../../../common/api-collection/TenantAdmin/LoginPolicies';
import DeletePolicy from './DeletePolicy';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import SpinningLoaderSM from '../../../../common/components/Loader/SpinningLoaderSM';
import LinkAccountOffCanvas from './LinkAccountOffCanvas';
import { GetAccounts } from '../../../../common/api-collection/TenantAdmin/Accounts';
import CommonModal from '../../../../common/components/modals/CommonModal';

function PolicyTab({ refreshAccount, setRefreshAccount }) {
  let domainsList = [];

  const navigate = useNavigate();

  const [unLinkAccount, setUnLinkAccount] = useState({
    isVisible: false,
    id: '',
    type: 'unlink',
    policyName: '',
    policyId: '',
    loading: '',
    accountId: '',
  });

  const [isDeleting, setIsDeleting] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const [page, setPage] = useState();
  const [searchTerm, setSearchTerm] = useState('');

  const [accountsList, setAccountsList] = useState([]);

  const [policyData, setPolicyData] = useState({
    isLoading: false,
    data: {},
    meta: {},
  });
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

  const [linkAccountOffCanvas, setLinkAccountOffCanvas] = useState({
    policyName: '',
    currentPolicyId: '',
    isVisible: false,
  });

  const handlePaginationFunction = (data) => {
    setPage(data);
  };

  const [policyToDelete, setPolicyToDelete] = useState({
    isVisible: false,
    id: '',
    name: '',
  });

  const [normalizedLoginPolicies, setNsetNormalizedLoginPolicies] = useState();

  const handleUnlinkAccount = () => {
    setUnLinkAccount({ ...unLinkAccount, loading: true });
    UnlinkAccountFromLoginPolicy(unLinkAccount?.policyId, [unLinkAccount?.accountId])
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Unlinked',
        });
        setRefresh(!refresh);
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while unlinking!',
        });
      })
      .finally(() => {
        setUnLinkAccount({ ...unLinkAccount, loading: false, isVisible: false });
      });
  };

  const handleDelete = () => {
    setIsDeleting(true);

    DeleteLoginPolicy(policyToDelete?.id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Policy deleted successfully!',
        });
        setRefresh(!refresh);
        setRefreshAccount(!refreshAccount);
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

  const getDomains = (accounts) => {
    domainsList = [];
    accounts?.length > 0 &&
      accounts?.map((account) => {
        normalizedLoginPolicies.domain &&
          Object.values(normalizedLoginPolicies.domain)?.map((domain) => {
            if (parseInt(domain?.attributes?.accountId, 10) === parseInt(account?.id, 10)) {
              domainsList.push(domain?.attributes?.subdomain);
            }
          });
      });
    return domainsList;
  };

  useEffect(() => {
    setPolicyData({
      isLoading: true,
      data: {},
    });
    ListLoginPolicies({ page, searchTerm })
      .then((response) => {
        setPolicyData({
          isLoading: false,
          data: response,
          meta: response?.meta?.pagination,
        });
      })
      .catch(() => {
        setPolicyData({
          isLoading: false,
          data: {},
        });
      });
  }, [page, searchTerm, refresh]);

  useEffect(() => {
    GetAccounts()?.then((response) => {
      setAccountsList({
        data: response?.data,
        included: response?.included,
      });
    });
  }, [refresh]);

  useEffect(() => {
    // Normalize the API response
    const normalizedData = normalize(policyData?.data);
    setNsetNormalizedLoginPolicies(normalizedData);
  }, [policyData]);

  return (
    <>
      <div className="row">
        <div className="col-12 col-md-5 mb-3">
          <SearchWithBorder
            placeholderText="Search policy"
            onChange={(e) => {
              setSearchTerm(e?.target?.value);
            }}
            clearBtn={() => {
              setSearchTerm('');
            }}
            searchTerm={searchTerm}
          />
        </div>
      </div>
      <PolicyViewAccordion className="d-flex flex-column gap-3">
        {policyData?.isLoading && (
          <div className="d-flex align-items-center justify-content-center">
            <SpinningLoaderSM />
          </div>
        )}

        {policyData?.data?.data?.map((policy) => (
          <CustomPolicyItem
            key={policy?.id}
            policy={policy}
            desc={getDomains(policy?.relationships?.accounts?.data)}
            setPolicyToDelete={setPolicyToDelete}
            setLinkAccountOffCanvas={setLinkAccountOffCanvas}
            domains={getDomains(policy?.relationships?.accounts?.data)}
            normalizedLoginPolicies={normalizedLoginPolicies}
            setUnLinkAccount={setUnLinkAccount}
          />
        ))}
      </PolicyViewAccordion>

      <div className="d-flex flex-column flex-md-row gap-4 justify-content-between mt-4 d-none">
        <div className="d-flex justify-content-between justif-content-md-start align-items-center gap-3">
          <input
            type="text"
            className="form-control bg-white w-50px h-50px text-center"
            id="exampleFormControlInput1"
            placeholder=""
            value={policyData?.meta?.per_page ? policyData?.meta?.per_page : ''}
            readOnly
          />
          <p className="fs-12px mb-0 d-flex">
            <span className="text-secondary ms-1"> Records per page</span>
          </p>
        </div>
        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="btn btn-lavender-web o-50 d-flex align-items-center justify-content-center w-26px h-26px w-md-40px h-md-40px me-auto me-md-0"
            disabled={policyData?.meta?.current_page === 1}
            onClick={() => {
              handlePaginationFunction(policyData.meta.current_page - 1);
            }}
          >
            <img src="/svg/icons/CaretLeft.svg" alt="" />
          </button>

          <button
            type="button"
            className="btn fw-semibold fg-blue-active d-flex align-items-center justify-content-center w-26px h-26px w-md-40px h-md-40px"
          >
            {policyData?.meta?.current_page}
          </button>

          {/* {policyData?.meta?.current_page < policyData?.meta?.total_pages ? (
            <button
              type="button"
              className="btn
              fw-semibold fg-blue-active d-flex align-items-center justify-content-center w-26px
              h-26px w-md-40px h-md-40px"
              onClick={() => {
                handlePaginationFunction(2);
              }}
            >
              {policyData.meta.current_page + 1}
            </button>
          ) : null} */}

          <button
            type="button"
            className="btn btn-lavender-web border d-flex align-items-center justify-content-center w-26px h-26px w-md-40px h-md-40px ms-auto ms-md-0"
            onClick={() => {
              handlePaginationFunction(policyData.meta.current_page + 1);
            }}
            disabled={policyData?.meta?.current_page === policyData?.meta?.total_pages}
          >
            <img src="/svg/icons/CaretRight.svg" alt="" />
          </button>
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

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
            navigate('/comm-admin-centre/manage-policy');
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

      <CommonModal
        isVisible={unLinkAccount?.isVisible}
        title="Unlink account"
        actionType={unLinkAccount?.type}
        text={` accounts from the custom policy ${unLinkAccount?.policyName}`}
        label={`To confirm this action please type “${unLinkAccount?.type}”`}
        btnLabel="Unlink"
        onClose={() => {
          setUnLinkAccount({
            isVisible: false,
            id: '',
            type: 'unlink',
            policyName: '',
            loading: '',
          });
        }}
        actionKey={unLinkAccount?.type}
        isProcessing={unLinkAccount?.loading}
        handleAction={() => {
          handleUnlinkAccount();
        }}
      />

      <LinkAccountOffCanvas
        currentPolicyId={linkAccountOffCanvas?.currentPolicyId}
        title={linkAccountOffCanvas?.policyName}
        show={linkAccountOffCanvas?.isVisible}
        accountsList={accountsList}
        setLinkAccountOffCanvas={setLinkAccountOffCanvas}
        handleRefresh={() => {
          setRefresh(!refresh);
          setRefreshAccount(!refreshAccount);
        }}
        policyData={policyData?.data?.data}
      />
    </>
  );
}

export default React.memo(PolicyTab);
