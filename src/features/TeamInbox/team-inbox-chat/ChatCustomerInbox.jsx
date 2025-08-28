import moment from 'moment';
import React from 'react';

function ChatLeftInbox({ chat }) {
  const isURL = (str) => {
    let url = '';
    try {
      url = new URL(str);
      if (url?.protocol === 'http:' || url?.protocol === 'https:') {
        return true;
      }
    } catch (error) {
      return false;
    }
    return false;
  };

  return (
    <div className="chat-left">
      <div className="d-flex flex-row gap-2">
        <div className="avatar min-width-2 h-4 w-4 d-inline-flex align-items-center justify-content-center text-center text  text-uppercase bg-light-blue rounded-circle position-relative fs-3" />
        <div className="d-flex flex-column pt-1">
          <div className="text-mist-gray d-block">
            {chat?.username}, {chat?.time && moment(chat?.time).format('HH:mm')}
          </div>
          <div className="d-flex mt-2  align-items-start">
            <div className="chat-cvr d-flex align-items-start flex-column w-100">
              <div className="chat-border bg-chat-blue p-3 d-flex flex-column align-items-end gap-2 mb-1">
                {chat?.message && isURL(chat?.message) ? (
                  <a href={chat?.message} target="_blank" rel="noopener noreferrer">
                    {chat?.message}
                  </a>
                ) : (
                  <span> {chat?.message}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatLeftInbox;
