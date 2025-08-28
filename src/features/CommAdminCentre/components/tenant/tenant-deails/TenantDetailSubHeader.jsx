import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CheckboxSlider from './CheckboxSlider';
import {
  CreditBalanceGet,
  TenantDetailsLists,
  TenantsActivation,
  ToggleFavourite,
} from '../../../../../common/api-collection/TenantAdmin/Tenant';
import useStore from '../../../store';

function TenantDetailSubHeader({ tenantId }) {
  const navigate = useNavigate();
  const { setToastAction } = useStore();
  const [tenantDetails, setTenantDetailsLists] = useState({
    data: {},
    isLoading: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [creditBalance, setCreditBalance] = useState({ amount: 0, isLoading: false });
  const handleCommonApiCall = async ({
    apiCall,
    data,
    id,
    onSuccess = () => {},
    onError = () => {},
    successMessage = 'Action completed successfully',
  }) => {
    try {
      await apiCall(data, id);
      setToastAction({
        isVisible: true,
        type: 'success',
        message: successMessage,
      });
      onSuccess();
      setIsLoading(false);
      setRefresh(!refresh);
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

  const handleToggleFavourite = (id, favStatus) => {
    const data = {
      type: 'organizations',
      attributes: { id, is_favourite: favStatus },
    };

    handleCommonApiCall({
      apiCall: ToggleFavourite,
      data,
      id,
      successMessage: `Plan has been ${
        favStatus === true ? 'add to favourites' : 'remove from favourites'
      }`,
    });
  };

  function flattenRelationshipData(mainObject, dataArray) {
    const result = JSON.parse(JSON.stringify(mainObject));
    if (result.relationships) {
      Object.keys(result.relationships).forEach((relationKey) => {
        const relationship = result.relationships[relationKey];
        if (relationship.data) {
          const relationType = relationship.data.type;
          const relationId = relationship.data.id;
          const matchingObject = dataArray.find(
            (item) => item.type === relationType && item.id === relationId
          );
          if (matchingObject) {
            result[relationKey] = {
              type: matchingObject.type,
              id: matchingObject.id,
              ...matchingObject.attributes,
            };
          }
        }
      });
      delete result.relationships;
    }

    return result;
  }

  useEffect(() => {
    setTenantDetailsLists({
      ...tenantDetails,
      isLoading: true,
    });
    TenantDetailsLists(tenantId)?.then((response) => {
      const convertArraytoObj = flattenRelationshipData(response?.data, response?.included);
      setTenantDetailsLists({
        data: convertArraytoObj || {},
        isLoading: false,
      });
    });
    setCreditBalance({ amount: 0, isLoading: true });
    CreditBalanceGet(tenantId)?.then((response) => {
      setCreditBalance({ amount: response?.wallet_balance || 0, isLoading: false });
    });
  }, [tenantId, refresh]);

  const handleToggleActivation = () => {
    setIsLoading(true);
    const data = {
      type: 'organizations',
      attributes: {
        id: parseInt(tenantDetails?.data?.id, 10),
        is_active: !tenantDetails?.data?.attributes?.is_active,
      },
    };
    handleCommonApiCall({
      apiCall: TenantsActivation,
      data,
      id: parseInt(tenantDetails?.data?.id, 10),
      successMessage: `Plan has been ${
        tenantDetails?.data?.attributes?.is_active === 1 ? 'deactivated' : 'activated'
      }`,
    });
  };

  return (
    <div className="rounded border shadow-1 bg-white" style={{ padding: '15px' }}>
      <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap">
        <div className="d-flex align-items-center gap-3">
          <div>
            <a
              href="/comm-admin-centre/tenant"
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
            <span
              className="rounded d-inline-block d-flex align-items-center justify-content-center"
              style={{ width: '45px', height: '45px', backgroundColor: '#EBF1FF' }}
            >
              <img src="/tenant/building.svg" alt="" />
            </span>
          </div>
          <div>
            <h4 className="fs-15px fw-500 mb-2">Starstruck Solutions</h4>
            <p className="fs-13px text-secondary m-0 color-blue-active">
              {tenantDetails?.data?.attributes?.customer_id || '___'}{' '}
              <span className="text-secondary">|</span> {tenantDetails?.data?.country?.name}{' '}
              <span className="text-secondary">|</span> {tenantDetails?.data?.owner?.email}{' '}
              <span className="text-secondary">|</span> {tenantDetails?.data?.owner?.phone}
            </p>
          </div>
        </div>
        <div className="d-flex align-items-center gap-lg-5 gap-3 flex-wrap">
          <div>
            <div
              className="d-flex align-items-center gap-2 px-3 rounded-3"
              style={{ backgroundColor: '#DFF6FD', width: '190px', height: '38px' }}
            >
              <p className="fs-13px m-0">Credit Balance:</p>
              <span className="fs-14px fw-500">{creditBalance?.amount}</span>
            </div>
          </div>
          <div className="d-flex align-items-center gap-1">
            <div className="d-flex align-items-center gap-2 me-4 position-relative">
              <div>
                <CheckboxSlider
                  id={tenantDetails?.data?.id}
                  checked={tenantDetails?.data?.attributes?.is_active}
                  onClick={handleToggleActivation}
                  isLoading={isLoading}
                />
              </div>
              <div>
                <label htmlFor="" className="fs-12px">
                  Active
                </label>
              </div>
              <div
                className="position-absolute"
                style={{ width: '1px', height: '100%', backgroundColor: '#000', right: '-12px' }}
              />
            </div>
            {/* <div>
              <a
                href="#configuration"
                className="boxed-icon"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <img
                  src="/tenant/settings.svg"
                  alt=""
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                />
              </a>
            </div> */}
            {/* <div>
              <a
                href="#users"
                className="boxed-icon"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <img src="/tenant/circle-arrow.svg" alt="" />
              </a>
            </div> */}
            <a
              href="#/"
              className="boxed-icon"
              onClick={(e) => {
                e.preventDefault();
                handleToggleFavourite(
                  tenantDetails?.data?.id,
                  !tenantDetails?.data?.attributes?.is_favourite
                );
              }}
            >
              {tenantDetails?.data?.attributes?.is_favourite ? (
                <img src="/tenant/star-fill.svg" alt="" data-tooltip-id="remove-from-favourites" />
              ) : (
                <img src="/tenant/star.svg" alt="" data-tooltip-id="add-to-favourites" />
              )}
            </a>
            {/* <div>
              <a
                href="#users"
                className="boxed-icon"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <img src="/sub-and-billing/3dod-horizondal.svg" alt="" />
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TenantDetailSubHeader;
