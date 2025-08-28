import React from 'react';
import ModalClose from '../../../common/components/modals/ModalClose';
import Modal from '../../../common/components/modals/Modal';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';
import { ResolveChatSession } from '../../../common/api-collection/ChatWidget/ChatMessages/OmniBoxSessions';

function ResolveModal({
  show,
  setIsResolveAndCreateTicket,
  setToastAction,
  isResolveAndCreateTicket,
  setSelectedSession,
  selectedSession,
  setIsTextFieldVisible,
}) {
  const handleResolve = () => {
    setIsResolveAndCreateTicket({ ...isResolveAndCreateTicket, isLoading: true });
    const data = {
      type: 'resolve',
      id: parseInt(selectedSession?.id, 10),
    };
    ResolveChatSession('chat', selectedSession?.id, data)
      ?.then((response) => {
        setIsTextFieldVisible(false);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Conversation Resolved: You have successfully resolved the conversation',
        });
        setSelectedSession({
          ...selectedSession,
          state: 'resolved',
          resolvedAt: response?.data?.attributes?.resolved_at,
        });
      })
      ?.catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while Resolving the Conversation!',
        });
      })
      ?.finally(() => {
        setIsResolveAndCreateTicket({
          isLoading: false,
          type: '',
          isVisible: false,
        });
      });
  };
  if (show) {
    return (
      <>
        <Modal width="429px" id="resolveTicketModal" show>
          <div className="d-flex justify-content-between">
            <p className="fs-17px text-primary fw-medium mb-3">Resolve conversation</p>
            <ModalClose
              onClose={() => {
                setIsResolveAndCreateTicket({ type: '', isVisible: false });
              }}
            />
          </div>
          <p className="text-primary mb-0 mt-3">
            This action will <span className="fw-medium">Resolve</span> the converation.
          </p>
          <p className="text-primary">Are you sure you want to proceed?</p>

          <div className="d-flex justify-content-center mt-3 border-0 gap-1 mt-4">
            <button
              type="button"
              id="resolveTicketBtn"
              onClick={(e) => {
                e.preventDefault();
                handleResolve();
              }}
              disabled={isResolveAndCreateTicket?.isLoading}
              className="bg-black d-flex align-items-center text-white px-sm-5 px-10px px-lg-4 py-12px rounded"
            >
              <i className="me-0 me-md-2">
                <span>
                  <img className="rounded-circle" src="/assets/check.svg" alt="# " />
                </span>
              </i>
              <span className="d-none d-md-block">
                {isResolveAndCreateTicket?.isLoading ? 'Resolving...' : 'Resolve'}
              </span>
            </button>

            <ButtonWhiteModalCancel
              text="cancel"
              onCancel={() => {
                setIsResolveAndCreateTicket({ type: '', isVisible: false });
              }}
            />
          </div>
        </Modal>
        <div className="modal-backdrop fade show" />
      </>
    );
  }

  return null;
}

export default ResolveModal;
