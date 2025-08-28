import React from 'react';

import FloatingButton from '../../../common/components/common/FloatingButton';

function ChatTextBoxActions({
  attachedFilesDetails,
  attachedImageDetails,
  setAttachedImageDetails,
  setTempMessageStore,
  handlesendChat,
  toggleEmojiPicker,
  setToastAction,
  fileInputRef,
}) {
  return (
    <div className="control d-flex p-2 p-lg-3 position-relative">
      <FloatingButton
        setAttachedImageDetails={setAttachedImageDetails}
        setTempMessageStore={setTempMessageStore}
        setToastAction={setToastAction}
        fileInputRef={fileInputRef}
        attachedImageDetails={attachedImageDetails}
      />

      <div className="pickerContainer" />
      <div className="ms-auto">
        <ul className="d-flex align-items-center">
          <li
            className={
              attachedImageDetails?.images?.length > 0 || attachedFilesDetails?.files?.length > 0
                ? 'd-none'
                : 'me-4'
            }
          >
            <button
              type="button"
              id="sendPrivateNoteBtn"
              className="btn bg-pale-peach rounded-3 px-4 py-12px d-flex align-items-center pulse"
              onClick={() => {
                handlesendChat({ type: 'Private Note', id: 6 });
              }}
            >
              <div className="me-0 me-md-2 send-with-lock position-relative">
                <img src="/assets/send.svg" alt="" />
              </div>
              <span className="d-none d-sm-block text-charcoal-grey">Send as private note</span>
            </button>
          </li>
          <li
            className={
              attachedImageDetails?.images?.length > 0 || attachedFilesDetails?.files?.length > 0
                ? 'd-none'
                : 'me-4'
            }
          >
            <a
              id="trigger"
              href="/#"
              onClick={(e) => {
                e.preventDefault();
                toggleEmojiPicker();
              }}
              className="trigger empty"
            >
              <i className="me-2">
                <img src="/assets/Smile-icon.svg" alt="" />
              </i>
            </a>
          </li>
          <li>
            <a
              id="chatSendBtn"
              href="/#"
              data-bs-toggle="tooltip"
              data-bs-title="Send message"
              data-bs-placement="top"
              className="send h-5 w-5 d-flex align-items-center justify-content-center bg-black text-center rounded-circle shadow-sm pulse"
              onClick={(e) => {
                e.preventDefault();
                handlesendChat({ type: 'Text', id: 1 });
              }}
            >
              <img src="/assets/send-w.svg" className="ms-1" alt="" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ChatTextBoxActions;
