import React from 'react';
import moment from 'moment';

import ReadMoreLess from '../../../common/components/common/ReadMoreLess';

function PrivateNote({ chat, id }) {
  return (
    <div className="chat-right">
      <div
        id="sentPrivateNote"
        className="private-note d-flex align-items-end justify-content-end message"
      >
        <div className="chat-cvr d-flex align-items-end justify-content-end w-100 w-md-50">
          <div className="d-flex flex-column align-items-end">
            <span className="text-mist-gray text-secondary d-block ps-4">
              <span className="tick h-3 w-3 d-inline-block me-1" /> Private note send by{' '}
              {chat?.agentId}, &nbsp; {chat?.createdAt && moment(chat?.createdAt)?.format('HH:mm')}
            </span>

            <div className="d-flex w-100 justify-content-end align-items-center mt-2">
              <div className="chat-border bg-light-yellow p-3 d-flex flex-column gap-2 mb-1">
                <div className="d-flex gap-3">
                  <img className="h-3 w-3" src="/assets/pvt-note.svg" alt="# " />

                  <div className="d-flex flex-column gap-2">
                    <ReadMoreLess
                      id={id}
                      text={chat?.message?.substring(0, 178)}
                      moreText={chat?.message?.substring(178)}
                      message={chat?.message}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrivateNote;
