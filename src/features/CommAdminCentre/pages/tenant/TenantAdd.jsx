import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TenantSubLayout from '../../components/tenant/TenantSubLayout';
import BackHeaderStrip from '../../components/tenant/BackHeaderStrip';
import TenantAddStepper from '../../components/tenant/add-tenant/TenantAddStepper';
import Step1 from '../../components/tenant/add-tenant/Step1';
import TenantSuccessModal from '../../components/tenant/modal/TenantSuccessModal';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import { TenantDetailsLists } from '../../../../common/api-collection/TenantAdmin/Tenant';

const TENANT_TYPES = {
  SELECT: 'select-type',
  FREE_TRIAL: 'free-trial',
  SUBSCRIPTION: 'subscription',
};

function TenantAdd() {
  const { id } = useParams();
  const [tenantType, setTenantType] = useState(id ? TENANT_TYPES.FREE_TRIAL : TENANT_TYPES.SELECT);
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [tenantDetails, setTenantDetailsLists] = useState({
    data: {},
    isLoading: false,
  });

  const handleTenantTypeChange = (type) => {
    if (!id) {
      setTenantType(type);
    }
  };

  const mergeObjDataStructures = (mainObject, dataArray) => {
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
  };

  useEffect(() => {
    setTenantDetailsLists({
      ...tenantDetails,
      isLoading: true,
    });
    if (id) {
      TenantDetailsLists(id)?.then((response) => {
        const convertArraytoObj = mergeObjDataStructures(response?.data, response?.included);
        setTenantDetailsLists({
          data: convertArraytoObj || {},
          isLoading: false,
        });
      });
    }
  }, [id]);

  return (
    <TenantSubLayout>
      <div
        className="bg-white rounded create__plan__outer p-md-4 p-3 scroll-custom tenant-content-height"
        style={{ height: 'calc(100vh - 142px)' }}
      >
        <BackHeaderStrip
          tenantType={tenantType}
          onTypeChange={handleTenantTypeChange}
          isEditMode={!!id}
        />
        {tenantType === TENANT_TYPES.SELECT && !id ? (
          <Step1 onTypeChange={handleTenantTypeChange} />
        ) : (
          <TenantAddStepper
            tenantType={tenantType}
            tenantDetails={tenantDetails?.data}
            onTypeChange={handleTenantTypeChange}
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            setToastAction={setToastAction}
            isEditMode={!!id}
            tenantId={id}
          />
        )}
        <TenantSuccessModal
          isVisible={isModalOpen.isVisible && isModalOpen.type === 'tenant-created'}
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
      </div>
    </TenantSubLayout>
  );
}

export default TenantAdd;
