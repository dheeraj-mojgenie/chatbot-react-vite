/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useMemo, useCallback } from 'react';
import Layout from '../../../common/layout';
import {
  DeleteDepartment,
  ListDepartments,
  UpdateDepartment,
} from '../../../common/api-collection/Department';
import { DeleteAgent } from '../../../common/api-collection/AgentManagemant';
import DeleteGroupModal from '../components/modals/DeleteGroupModal';
import DeleteContactModal from '../components/modals/DeleteContactModal';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import AddCompanyOffCanvas from '../components/off-canvas/AddCompanyOffCanvas';
import DepartmentsHeader from '../components/DepartmentsHeader';
import StartAcall from '../components/StartAcall';
import ConnectionCall from '../components/ConnectionCall';
import ConnectedCall from '../components/ConnectedCall';
import OnHoldCall from '../components/OnHoldCall';
import AgentListing from '../components/AgentListing';
import DepartmentsList from '../components/DepartmentsList';
import EditDepartmentOffCanvas from '../components/off-canvas/EditDepartmentOffCanvas';
import ToastError from '../../../common/components/toast/ToastError';
import ClearModel from '../../../common/components/modals/ClearModel';

function AgentsDepartments() {
  const [departments, setDepartments] = useState();
  const [showAddDepartment, setShowAddDepartment] = useState(false);
  const [showClearDepartment, setShowClearDepartment] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState();
  const [selectedAgent, setSelectedAgent] = useState();
  const [showEditDepartment, setShowEditDepartment] = useState();
  const [showDeleteDepartment, setShowDeleteDepartment] = useState(false);
  const [showDeleteAgent, setShowDeleteAgent] = useState(false);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState();
  const [agentCount, setAgentCount] = useState(0);
  const [reload, setReload] = useState(0);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMobileDepartmentPage, setIsMobileDepartmentPage] = useState(false);

  const handleReload = useCallback(() => {
    setReload((prev) => prev + 1);
  }, []);

  const setToastMessage = useCallback((message, type = 'success') => {
    setToastAction({
      isVisible: true,
      type,
      message,
    });
  }, []);

  const onActionSelect = useCallback((id, action) => {
    switch (action) {
      case 'addDepartment':
        setShowAddDepartment(true);
        break;
      case 'clearDepartment':
        setSelectedDepartment(id);
        setShowClearDepartment(true);
        break;
      case 'editDepartment':
        setSelectedDepartment(id);
        setShowEditDepartment(true);
        break;

      case 'deleteDepartment':
        setSelectedDepartment(id);
        setShowDeleteDepartment(true);
        break;

      case 'deleteAgent':
        setSelectedAgent(id);
        setShowDeleteAgent(true);
        break;

      case 'editAgent':
        setSelectedAgent(id);
        break;

      default:
    }
  }, []);

  const listDepartments = useCallback(async () => {
    try {
      const response = await ListDepartments();
      setDepartments(response?.data);
    } catch (error) {
      setToastMessage('Error loading departments!', 'failed');
    }
  }, [setToastMessage]);

  const deleteDepartment = useCallback(async () => {
    setShowDeleteDepartment(false);
    try {
      await DeleteDepartment(selectedDepartment);
      handleReload();
      setToastMessage('Department deleted!');
    } catch (error) {
      setToastMessage(
        error?.response?.data?.message || 'Error while deleting department!',
        'failed'
      );
    }
  }, [selectedDepartment, handleReload, setToastMessage]);

  const clearDepartment = useCallback(async () => {
    setShowClearDepartment(false);
    setShowDeleteDepartment(false);
    const data = {
      type: 'departments',
      id: parseInt(selectedDepartment, 10),
      relationships: {
        agents: {
          data: [],
        },
      },
    };

    try {
      await UpdateDepartment(data, selectedDepartment);
      handleReload();
      setToastMessage('Department cleared!');
    } catch (error) {
      setToastMessage(
        error?.response?.data?.message || 'Error while clearing department!',
        'failed'
      );
    }
  }, [selectedDepartment, handleReload, setToastMessage]);

  const deleteAgent = useCallback(async () => {
    setShowDeleteAgent(false);
    try {
      await DeleteAgent(selectedAgent);
      handleReload();
      setToastMessage('Agent deleted!');
    } catch (error) {
      setToastMessage(error?.response?.data?.message || 'Error while deleting Agent!', 'failed');
    }
  }, [selectedAgent, handleReload, setToastMessage]);

  const handleAgentCount = useCallback((count) => {
    setAgentCount(count);
  }, []);

  const handleSelectedDepartmentId = useCallback((id) => {
    setSelectedDepartmentId(id);
  }, []);

  useEffect(() => {
    listDepartments();
  }, [listDepartments, reload]);

  const memoizedDepartments = useMemo(() => departments, [departments]);

  const memoizedCallbacks = useMemo(
    () => ({
      onActionSelect,
      handleAgentCount,
      handleSelectedDepartmentId,
      handleReload,
    }),
    [onActionSelect, handleAgentCount, handleSelectedDepartmentId, handleReload]
  );

  return (
    <Layout
      title="Gsoft Admin"
      sideNavIcon="/assets/sidenav/admin-image.svg"
      favIcon="/assets/favIcons/favicon-admin.ico"
      headerTitle="Contacts"
      active="/app/comm-telephony/agents-departments"
    >
      <div className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
        <div className="col-lg-12 ps-lg-0">
          <div className="row h-100">
            <div className="col-12">
              <div className="row gx-0 bg-white rounded content-area shadow-1">
                <DepartmentsHeader
                  setIsMobileDepartmentPage={setIsMobileDepartmentPage}
                  isMobileMode={isMobileDepartmentPage}
                />
                <AgentListing
                  isMobileMode={isMobileDepartmentPage}
                  onActionSelect={memoizedCallbacks.onActionSelect}
                  selectedDepartmentId={selectedDepartmentId}
                  reload={reload}
                  agentCount={memoizedCallbacks.handleAgentCount}
                  setReload={memoizedCallbacks.handleReload}
                  departments={memoizedDepartments}
                  setToastAction={setToastAction}
                />
                <DepartmentsList
                  isMobileMode={isMobileDepartmentPage}
                  departments={memoizedDepartments}
                  agentCount={agentCount}
                  onActionSelect={memoizedCallbacks.onActionSelect}
                  setSelectedDepartmentId={memoizedCallbacks.handleSelectedDepartmentId}
                  reloadList={memoizedCallbacks.handleReload}
                  reload={reload}
                  setIsMobileDepartmentPage={setIsMobileDepartmentPage}
                />
                <ClearModel
                  isOpen={showClearDepartment}
                  onClose={() => {
                    setShowClearDepartment(false);
                  }}
                  callBack={clearDepartment}
                  text=" the users from the list."
                  label="To confirm this action please type "
                  action="“Clear”"
                  setShowDeleteModal={showClearDepartment}
                  btnLabel="Clear"
                />
                <StartAcall setIsConnecting={() => setIsConnecting()} />
                <ConnectionCall
                  isConnecting={isConnecting}
                  setIsConnecting={() => setIsConnecting()}
                />
                <ConnectedCall />
                <OnHoldCall />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AddCompanyOffCanvas
        show={showAddDepartment}
        reloadList={memoizedCallbacks.handleReload}
        onClose={() => {
          setShowAddDepartment(false);
        }}
        setToastAction={setToastAction}
      />

      <EditDepartmentOffCanvas
        show={showEditDepartment}
        id={selectedDepartment}
        onClose={() => setShowEditDepartment(false)}
        setToastAction={setToastAction}
        reloadList={memoizedCallbacks.handleReload}
      />

      <DeleteGroupModal
        show={showDeleteDepartment}
        onClose={() => setShowDeleteDepartment(false)}
        onDelete={() => {
          deleteDepartment();
        }}
        setToastAction={setToastAction}
      />

      <DeleteContactModal
        show={showDeleteAgent}
        onClose={() => setShowDeleteAgent(false)}
        onDelete={() => {
          deleteAgent();
        }}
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
    </Layout>
  );
}

export default AgentsDepartments;
