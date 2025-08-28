import React, { useEffect } from 'react';

function ChatTextBox({
  attachedFilesDetails,
  attachedImageDetails,
  tempMessageStore,
  setSelectedEmoji,
  handleKeyDown,
  addMessage,
  isDisabled = false,
  handleIsInputActive,
  chatTextBoxRef,
}) {
  const handleInputFocus = () => {
    handleIsInputActive(true);
  };

  const handleInputBlur = () => {
    handleIsInputActive(false);
  };

  const handleClickOutside = (event) => {
    if (chatTextBoxRef?.current && !chatTextBoxRef?.current?.contains(event.target)) {
      handleIsInputActive(false);
    }
  };

  useEffect(() => {
    window.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <textarea
      ref={chatTextBoxRef}
      disabled={isDisabled}
      id="chatTextBox"
      className={`chat-text-box chatTextBox form-control border-0 rounded-2 bg-transparent p-3 p-lg-4 ${
        attachedImageDetails?.images?.length > 0 || attachedFilesDetails?.files?.length > 0
          ? 'd-none chat-text-box-with-attach'
          : ''
      }`}
      placeholder="‘Shift + Enter’ to add a new line; Start with 'Shift + #' to select a Stored Response"
      value={tempMessageStore?.message}
      onKeyDown={handleKeyDown}
      readOnly={attachedImageDetails?.images?.length > 0 || attachedFilesDetails?.files?.length > 0}
      onInput={(e) => {
        addMessage(e.target.value);
        setSelectedEmoji('');
      }}
      onFocus={handleInputFocus}
      onBlur={handleInputBlur}
    />
  );
}

export default ChatTextBox;
