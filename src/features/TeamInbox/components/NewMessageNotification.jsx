import React from 'react';

function NewMessageNotification({ isVisible, bottomRef }) {
  if (isVisible) {
    return (
      <div className="d-flex align-items-center justify-content-center mt-4" ref={bottomRef}>
        <div className="chat-notify-msg d-flex align-items-center justify-content-center rounded-pill bg-dark w-20 p-2">
          <a
            className="text-white"
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            1 New message
          </a>
        </div>
      </div>
    );
  }

  return null;
}

export default NewMessageNotification;
