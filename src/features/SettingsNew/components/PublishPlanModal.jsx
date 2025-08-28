import React, { useEffect, useState } from 'react';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';
import Input from '../../../common/components/forms/Input';
import ButtonWhiteModalCancel from '../../CommVoice/components/ButtonWhiteModalCancel';

function PublishPlanModal({ show, actionKey, onClose, handleAction, isProcessing }) {
  const [key, setKey] = useState('');
  const [isDisabled, setIsDisabled] = useState(true);

  const handleOnClose = () => {
    setKey('');
    onClose();
  };
  useEffect(() => {
    if (key && key.toLocaleLowerCase() === actionKey?.toLocaleLowerCase()) {
      setIsDisabled(false);
    } else {
      setIsDisabled(true);
    }
  }, [key]);

  if (show) {
    return (
      <Modal show={show} width="500px" id="publishplan">
        <div className="d-flex justify-content-between">
          <div className="d-flex flex-column">
            <p className="fs-16px text-primary fw-medium">Publish Plan</p>
            <p className="text-primary mb-3">This action will publish the Subscription Plans</p>
          </div>

          <ModalClose onClose={handleOnClose} />
        </div>

        <div className="d-flex gap-3 p-3 rounded bg-off-green mb-3">
          <div>
            <img src="/svg/icons/info-blue.svg" alt="info" />
          </div>
          <div>
            <p className="mb-0 text-mariner">
              Once you publish the plans will be updated at the customer panel
            </p>
          </div>
        </div>
        <Input
          label="To confirm this action please type “Publish”"
          id="AgentXYZ"
          placeholder="Type “Publish”"
          type="textbox"
          disabled={false}
          onChange={(e) => {
            setKey(e.target.value);
          }}
        />

        <div className="modal-footer border-top-0 justify-content-start p-0 mt-4 gap-1">
          <button
            id="addPublishButton"
            type="button"
            className="addPublishButton btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
            onClick={() => {
              setKey('');
              handleAction();
            }}
            disabled={isDisabled}
          >
            Publish{' '}
          </button>
          <ButtonWhiteModalCancel text="Cancel" onCancel={handleOnClose} />
        </div>
      </Modal>
    );
  }
}

export default PublishPlanModal;
