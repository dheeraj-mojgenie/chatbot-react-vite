import React, { useState } from 'react';
import Input from '../../../../../common/components/forms/Input';
import ButtonWhiteModalCancel from '../../../../../common/components/buttons/ButtonWhiteModalCancel';

function ChangePlanModal({
  isVisible,
  onClose,
  isLoading,
  actionKey,
  existingPlan = '',
  newPlan = '',
  planId,
}) {
  const [confirmationText, setConfirmationText] = useState('');

  const handleAction = () => {
    if (confirmationText.toLocaleLowerCase() === 'change') {
      setConfirmationText('');
      actionKey(planId);
    }
  };
  return (
    <>
      <div>
        <div
          className={`modal fade ${isVisible ? 'show' : ''}`}
          id="changePlanModal"
          style={{ display: isVisible ? 'block' : 'none' }}
        >
          <div className="modal-dialog">
            <div className="modal-content border-0 shadow-1">
              <div className="modal-body p-23px">
                <div className="d-flex justify-content-between">
                  <p className="fw-500 fs-16px">Change Plan</p>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
                <p className="fs-13px text-secondary mb-0">
                  This action will update the plan of the selected Tenant{' '}
                  <span className="fw-500">Starstruck Solutions</span>.
                </p>
                <p className="mb-0 mt-3">
                  Existing Plan: <span className="fw-500">{existingPlan}</span>
                </p>
                <p className="">
                  New Plan: <span className="fw-500">{newPlan}</span>
                </p>
                <div className="p-3 bg-brown-box rounded d-flex gap-2 mt-3 mb-3">
                  <div>
                    <img src="/tenant/info-brown.svg" alt="" />
                  </div>
                  <div>
                    <p className="mb-0">
                      On changing the plan an invoice will be generated and send to the customer.
                    </p>
                  </div>
                </div>

                <div className="mt-1">
                  <Input
                    type="text"
                    label="To confirm this action please type “Change”"
                    placeholder="Type “Change”"
                    value={confirmationText}
                    onChange={(e) => setConfirmationText(e.target.value)}
                  />
                </div>

                <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
                  <button
                    type="button"
                    className="btn bg-black d-flex align-items-center text-white  px-4 py-12px"
                    onClick={handleAction}
                    disabled={isLoading || confirmationText.toLocaleLowerCase() !== 'change'}
                  >
                    {isLoading ? 'Changing...' : 'Change'}
                  </button>
                  <ButtonWhiteModalCancel text="Cancel" onClick={onClose} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="modal-backdrop fade show" style={{ display: isVisible ? 'block' : 'none' }} />
    </>
  );
}

export default ChangePlanModal;
