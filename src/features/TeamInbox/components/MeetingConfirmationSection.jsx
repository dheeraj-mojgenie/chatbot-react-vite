import React from 'react';

function MeetingConfirmationSection() {
  return (
    <div className="chat-left">
      <div className="d-flex flex-row chat-flex">
        <div className="avatar h-4 w-4 d-inline-flex align-items-center justify-content-center text-center text text-uppercase bg-light-blue rounded-circle position-relative fs-3" />
        <div className="d-flex flex-column pt-1 ps-2">
          <div className="name">Amanda Hug, 18:15</div>
          <div className="d-flex mt-2 align-items-start">
            <div className="chat-cvr d-flex align-items-start flex-column w-100">
              <div className="chat-border bg-chat-blue p-3 d-flex flex-column align-items-end gap-2 mb-1">
                <div className="chat-calendar d-flex align-items-start gap-3">
                  <div>
                    <img src="/assets/chat-calendar.svg" alt="" />
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <div className="text-primary fw-500">Meeting confirmed!</div>
                    <div className="text-secondary">
                      <span className="text-secondary">October</span>
                      <span className="text-primary fw-500">31, 2022</span>
                      <br />
                      <span className="text-primary fw-500">08:00 am,</span>
                      <span className="text-secondary">15 minutes</span>
                    </div>
                    <div>
                      <a href="/calendar/">Open google calendar</a>
                    </div>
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

export default MeetingConfirmationSection;
