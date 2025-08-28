import React from 'react';

function CalendarLinkSection() {
  return (
    <div id="sentCalendar" className="chat-right d-none">
      <div className="d-flex align-items-start">
        <div className="chat-cvr d-flex align-items-end w-100 justify-content-end">
          <div className="d-flex flex-column align-items-end">
            <span className="text-mist-gray text-secondary d-block ps-4">
              <span className="tick h-3 w-3 d-inline-block me-1" /> Steven Paul, 18:00
            </span>
            <div className="d-flex w-100 justify-content-end align-items-center mt-2">
              <div className="chat-border bg-cyan-blue p-3 d-flex flex-column gap-2 mb-1">
                <div className="chat-calendar d-flex align-items-center gap-3">
                  <div>
                    <img src="/assets/chat-calendar.svg" alt="" />
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <div className="text-primary fw-500">Calendar sent</div>
                    <div className="text-secondary">Calendar link shared</div>
                  </div>
                </div>
                <div className="d-flex flex-row">
                  <div>
                    <a
                      className="fw-500"
                      href="https://imaginative-druid-c849bf.netlify.app/calendar/"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      https://meeting.google.in.calendar
                    </a>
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

export default CalendarLinkSection;
