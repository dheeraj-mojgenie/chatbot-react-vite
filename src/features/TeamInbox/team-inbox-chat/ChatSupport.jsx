import moment from 'moment';
import React from 'react';

function ChatRight({ chat }) {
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
    <div className="chat-right">
      <div className="d-flex  align-items-start">
        <div className="chat-cvr d-flex align-items-end w-100 justify-content-end">
          <div className="d-flex flex-column align-items-end">
            <span className="text-mist-gray text-secondary d-block ps-4 ">
              {' '}
              <span className="tick h-3 w-3 d-inline-block me-1" /> {chat?.agentId},{' '}
              {chat?.createdAt && moment(chat?.createdAt).format('HH:mm')}
            </span>
            <div className="d-flex w-100 justify-content-end align-items-center mt-2">
              <div className="chat-border bg-cyan-blue p-3 d-flex flex-column align-items-end gap-2 mb-1">
                {chat?.message && isURL(chat?.message) ? (
                  <a href={chat?.message} target="_blank" rel="noopener noreferrer">
                    {chat?.message}
                  </a>
                ) : (
                  chat?.message?.split('\n').map((line, i) => <p key={i}>{line}</p>)
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatRight;
