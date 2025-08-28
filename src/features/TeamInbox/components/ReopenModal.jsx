import React from 'react';
import ModalClose from '../../../common/components/modals/ModalClose';
import Modal from '../../../common/components/modals/Modal';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';
import { ReopenChatSession } from '../../../common/api-collection/ChatWidget/ChatMessages/OmniBoxSessions';

function ReopenModal({
  setReopenConversationData,
  reopenConversationData,
  show,
  setToastAction,
  setSelectedSession,
  selectedSession,
  setIsTextFieldVisible,
}) {
  const handleReopen = () => {
    setReopenConversationData({ ...reopenConversationData, isLoading: true });
    const data = {
      type: 'chat_sessions',
      id: parseInt(selectedSession?.id, 10),
    };
    ReopenChatSession('chat', selectedSession?.id, data)
      ?.then((response) => {
        setIsTextFieldVisible(true);
        setToastAction({
          isVisible: true,
          type: 'success',
          message:
            'Conversation Reopened: You have successfully reopened the conversation          ',
        });
        setSelectedSession({
          ...selectedSession,
          state: 'reopened',
          reopendAt: response?.data?.attributes?.updated_at,
        });
      })
      ?.catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.error?.message
            ? error?.response?.data?.error?.message
            : 'Error while opening the Conversation!',
        });
      })
      ?.finally(() => {
        setReopenConversationData({
          isLoading: false,
          type: '',
          isVisible: false,
        });
      });
  };

  if (show) {
    return (
      <>
        <Modal width="450px" id="reopenModal" show>
          <div className="d-flex justify-content-between">
            <p className="fs-17px text-primary fw-medium mb-3">Reopen conversation</p>
            <ModalClose
              onClose={() => {
                setReopenConversationData({ isVisible: false });
              }}
            />
          </div>
          <p className="fs-13px text-primary mt-3">
            This action will <span className="fw-medium">Reopening</span> this conversation, it will
            be added to the New&apos; conversation view.
          </p>

          {/* <!-- Modal footer --> */}
          <div className="modal-footer d-flex justify-content-center mt-3 border-0">
            <button
              type="button"
              id="ticketReopen"
              className="btn bg-black d-flex align-items-center text-white px-4 py-12px"
              disabled={reopenConversationData?.isLoading}
              onClick={() => {
                handleReopen();
              }}
            >
              <i className="me-2">
                <span>
                  <img className="rounded-circle" src="/assets/reopen.svg" alt="# " />
                </span>
              </i>
              <span>{reopenConversationData?.isLoading ? 'loading...' : 'Reopen'}</span>
            </button>
            <ButtonWhiteModalCancel
              text="cancel"
              onCancel={() => {
                setReopenConversationData({ isVisible: false });
              }}
            />
          </div>
        </Modal>
        <div className="modal-backdrop show" />
      </>
    );
  }
  return null;
}

export default ReopenModal;
