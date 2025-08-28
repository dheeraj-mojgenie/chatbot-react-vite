import React from 'react';
import ImageBadge from '../../../common/components/badges/ImageBadge';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';

function ChatCalendar() {
  return (
    <>
      {/* <!--  calendar starts --> */}

      <div id="stored-response-calendar" className="bg-white shadow collapse floating-box rounded">
        <ul id="sr-menu" className="sr-menu">
          <div className="sr-box p-4">
            <div className="d-flex justify-content-between align-items-center mb-3 gap-3">
              <div className="d-flex flex-column">
                <p className="fw-medium fs-14px text-primary mb-0">Calendar</p>
                <p className="fw-normal fs-14px text-secondary mb-0">
                  Schedule a meeting with customer with a link
                </p>
              </div>
              <ImageBadge
                bgColor="chat-blue"
                height="5"
                width="5"
                img="/assets/settings-agent-icon.svg"
              />
            </div>

            <div className="sr-list-box scroll-custom pe-2">
              <li
                id="shareCalendar"
                className="d-flex align-items-center justify-content-between mb-4 mt-4"
                // role="button"
              >
                <a
                  className="text-primary fw-medium calendar-link"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <img className="me-2" src="/assets/sr-calendar.svg" alt="" />
                  share calendar
                </a>
                <div>
                  <img src="/assets/sr-send-blue.svg" alt="" />
                </div>
              </li>
              <hr className="m-0 border-black o-16" />
              <li
                id="shareToTeamMember"
                className="d-flex align-items-center justify-content-between mb-4 mt-4"
                // role="button"
                data-bs-toggle="collapse"
                data-bs-target="#team-calendar"
              >
                <a
                  className="text-primary fw-medium calendar-link"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <img className="me-2" src="/assets/sr-calendar.svg" alt="" />
                  Share a team member’s calendar
                </a>
                <div>
                  <img src="/assets/sr-right-arrow.svg" alt="" />
                </div>
              </li>
            </div>
          </div>
        </ul>
      </div>
      {/* <!--  calendar ends --> */}

      {/* <!-- team member calendar starts --> */}

      <div id="team-calendar" className="bg-white shadow collapse floating-box  rounded">
        <ul id="sr-menu" className="sr-menu">
          <div className="sr-box p-4">
            <div className="d-flex justify-content-between align-items-center mb-3 gap-3">
              <div className="d-flex gap-3">
                <a
                  id="teamMemberBack"
                  data-bs-toggle="collapse"
                  data-bs-target="#stored-response-calendar"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <img src="/assets/sr-back.svg" alt="" />
                </a>
                <p className="fw-medium fs-14px text-primary mb-0">Team members calendar</p>
              </div>
            </div>
            <div className="d-flex flex-row align-items-center">
              <SearchWithBorder
                placeholderText="Search team member"
                onChange={() => {}}
                clearBtn={() => {}}
              />
            </div>
            <div className="sr-list-box scroll-custom pe-2">
              <li
                className="d-flex align-items-center justify-content-between mb-4 mt-4"
                // role="button"
              >
                <div className="d-flex gap-3">
                  <img className="me-2" src="/assets/sr-calendar-team.svg" alt="" />
                  <div className="d-flex flex-column">
                    <p className="mb-0 fw-medium">William</p>
                    <p className="mb-0">Stock Calendar</p>
                  </div>
                </div>

                <div role="button">
                  <img
                    data-bs-toggle="tooltip"
                    data-bs-title="Send calender"
                    src="/assets/sr-send-blue.svg"
                    alt=""
                  />
                </div>
              </li>
              <hr className="m-0 border-black o-16" />
              <li
                className="d-flex align-items-center justify-content-between mb-4 mt-4"
                // role="button"
              >
                <div className="d-flex gap-3">
                  <img className="me-2" src="/assets/sr-calendar-team.svg" alt="" />
                  <div className="d-flex flex-column">
                    <p className="mb-0 fw-medium">William</p>
                    <p className="mb-0">Stock Calendar</p>
                  </div>
                </div>

                <div role="button">
                  <img
                    data-bs-toggle="tooltip"
                    data-bs-title="Send calender"
                    src="/assets/sr-send-blue.svg"
                    alt=""
                  />
                </div>
              </li>
            </div>
          </div>
        </ul>
      </div>
      {/* <!-- team member calendar ends --> */}
    </>
  );
}

export default ChatCalendar;
