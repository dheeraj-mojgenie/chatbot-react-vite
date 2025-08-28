import React from 'react';
import AccordionCustom from '../../../common/components/common/AccordionCustom';

function MobileViewRightSection() {
  return (
    <div>
      <a
        className="ms-3 d-block d-lg-none bg-cyan-blue d-flex align-items-center justify-content-center flex-direction-column rounded-circle p-2"
        data-bs-toggle="offcanvas"
        href="#offcanvasRightSecMob"
        role="button"
        aria-controls="offcanvasRightSecMob"
      >
        <img src="/assets/mobile-filter.svg" alt="" />
        <div
          data-bs-toggle="tooltip"
          data-bs-placement="top"
          title="Filter"
          data-bs-original-title="Filter"
          aria-label="Filter"
        />
      </a>

      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="offcanvasRightSecMob"
        aria-labelledby="offcanvasRightSecMobLabel"
      >
        <div className="offcanvas-body">
          <div className="panel-right">
            <div className="clear-div">
              {/* <!--/.user details box--> */}
              <div className="card box-grey card p-4 bg-white border-0 shadow-6 mb-3 rounded">
                <div className="d-flex flex-column align-items-center mb-4 text-center">
                  <div className="ps-3 w-100">
                    <div className="d-flex flex-column align-items-center gap-3">
                      <div className="d-flex flex-column">
                        <div className="card-round">
                          <div className="card-round">
                            <div className="avatar h-12 w-12 d-inline-flex align-items-center justify-content-center text-center text text-uppercase bg-light-blue rounded-circle position-relative fs-3" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <span className="card-name fs-14px d-block fw-500 text-primary">
                          Gsoftcomm
                        </span>
                        <span className="text-gray-medium fs-12px d-block mt-2">
                          <a href="/#">
                            <i className="me-1">
                              <img src="/assets/location.svg" alt="" />
                            </i>
                          </a>
                          Location
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-center my-3">
                  <i className="me-2">
                    <img src="/assets/mail.svg" alt="" />
                  </i>
                  <a href="/#">name@example.com</a>
                </div>
                <div className="d-flex align-items-center">
                  <i className="me-2">
                    <img src="/assets/call.svg" alt="" />
                  </i>
                  <a href="/#" className="text-primary fw-500">
                    +1 6573456228
                  </a>
                </div>
                <div className="box-grey-footer bg-white rounded d-flex align-items-center p-3 mt-3">
                  <span>
                    <label className="text-secondary">Identifier:</label>
                    74474012152860
                  </span>
                  <a href="/#" className="ms-auto copy-button copy-identifier">
                    <img src="/assets/duplicate.svg" alt="" />
                  </a>
                </div>
              </div>
              {/* <!--/.user details box-->
                  <!-- Accordion box --> */}

              <AccordionCustom
                image="/assets/chat-image.svg"
                title="Chat Update"
                id="accordionChat"
                parent="#accordionChat"
                collapseId="chatUpdate"
                collapseTarget="#chatUpdate"
              >
                {/* <!-- Accordion box --> */}
                <a
                  href="/#"
                  className="text-contrast-blue fs-12 fw-normal bg-transparent align-items-center rounded-pill py-1 px-2 chat-widget bg-white"
                >
                  <i>
                    <img className="me-2" src="/assets/facebook.svg" alt="" />
                  </i>
                  Amanda_hug
                </a>
                <span className="d-block my-2 mt-4">
                  <label className="text-primary">Last Seen:</label>
                  <span className="text-secondary">13/03/2022 11:31 AM</span>
                </span>
                <span className="d-block my-2">
                  <label className="text-primary">Created on:</label>
                  <span className="text-secondary">13/03/2022 11:31AM</span>
                </span>
              </AccordionCustom>

              <AccordionCustom
                image="/assets/help-desk.svg"
                title="Support desk"
                id="accordionSupport"
                parent="#accordionSupport"
                collapseId="chatSupport"
                collapseTarget="#chatSupport"
              >
                <a href="/#" className="d-flex align-items-center text-blue-badge">
                  <i className="me-2">
                    <img src="/assets/create-tckt.svg" alt="" />
                  </i>
                  Create Ticket
                </a>

                <div className="p-3 rounded-3 mt-4 bg-titan-white">
                  <div className="d-flex align-items-center">
                    <div>
                      <img className="me-3" src="/assets/help-support.svg" alt="" />
                    </div>
                    <div className="d-flex flex-column gap-2">
                      <div className="fw-500">T12345</div>
                      <div>Conversation with Paige Turner</div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className="d-block my-2">
                      <label className="text-secondary">Created on:</label>
                      <span className="text-primary">12/03/2022 11:31AM</span>
                    </span>
                    <span className="d-block my-2">
                      <label className="text-secondary">Due in:</label>
                      <span className="text-primary">13/03/2022 11:31AM</span>
                    </span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mt-4">
                    <a href="/#">
                      <span className="rounded-3 fw-semibold text-uppercase py-2 px-2 fs-11 d-flex align-items-center justify-content-center bg-hawkes-blue text-royal-blue">
                        Open
                      </span>
                    </a>
                    <a href="/#">
                      <span className="text-secondary">
                        <i className="me-1">
                          <img src="/assets/no-agent-icon.svg" alt="" />
                        </i>
                        No agent
                      </span>
                    </a>
                  </div>
                </div>
              </AccordionCustom>

              <AccordionCustom
                image="/assets/side-messages.svg"
                title="Recent conversations"
                id="accordionConversation"
                parent="#accordionConversation"
                collapseId="recentConversation"
                collapseTarget="#recentConversation"
              >
                <a
                  href="/#"
                  className="text-contrast-blue fs-12 fw-normal bg-transparent align-items-center rounded-pill py-1 px-2 chat-widget bg-white"
                >
                  <i>
                    <img className="me-2" src="/assets/facebook.svg" alt="" />
                  </i>
                  Amanda_hug
                </a>
                <span className="d-block my-2 mt-4">
                  Conversation with
                  <a className="fw-500" href="/#">
                    Paige Turner
                  </a>
                </span>
                <span className="d-block my-2">
                  <label className="text-primary">Duration:</label>
                  <span className="text-secondary">10 minutes</span>
                </span>
                <div className="d-flex mt-2">
                  <a href="/#">
                    <span className="rounded-3 fw-semibold text-uppercase py-2 px-2 fs-11 d-flex align-items-center justify-content-center bg-hawkes-blue text-royal-blue">
                      Open
                    </span>
                  </a>
                </div>
              </AccordionCustom>
              <AccordionCustom
                image="/assets/device.svg"
                title="Device properties"
                id="accordionDevice"
                parent="#accordionDevice"
                collapseId="device"
                collapseTarget="#device"
              >
                {/* <!-- Accordion box --> */}

                <span className="d-block my-2">
                  <label className="text-secondary">OS:</label>
                  <span className="text-primary">Web</span>
                </span>
                <span className="d-block my-2">
                  <label className="text-secondary">Browser:</label>
                  <span className="text-primary">Chrome</span>
                </span>
                <span className="d-block my-2">
                  <label className="text-secondary">Browser version:</label>
                  <span className="text-primary">103.0.0.0</span>
                </span>
                <span className="d-block my-2">
                  <label className="text-secondary">Device:</label>
                  <span className="text-primary">Desktop</span>
                </span>
              </AccordionCustom>

              <AccordionCustom
                image="/assets/sidebar-timeline.svg"
                title="Timeline"
                id="accordionTimeline"
                parent="#accordionTimeline"
                collapseId="timeline"
                collapseTarget="#timeline"
              >
                {/* <!-- Accordion box --> */}

                <div className="sidebar-timeline">
                  <div className="user-timeline user-date">
                    <div className="user-action p-3" />
                  </div>
                  <div className="user-timeline user-history">
                    <div className="user-action p-1">
                      <div className="text-primary">Sign into gsoftcomm</div>
                      <div className="text-santa-grey">5:30pm</div>
                    </div>
                  </div>

                  <div className="user-timeline user-history">
                    <div className="user-action p-1">
                      <div className="text-primary">Sign into gsoftcomm</div>
                      <div className="text-santa-grey">5:30pm</div>
                    </div>
                  </div>
                  <div className="user-timeline user-date">
                    <div className="user-action p-3" />
                  </div>
                  <div className="user-timeline user-history user-history-end">
                    <div className="user-action p-1">
                      <div className="text-primary">Ticket has</div>
                      <div className="text-santa-grey">5:30pm</div>
                    </div>
                  </div>
                </div>
              </AccordionCustom>
              <AccordionCustom
                image="/assets/chat-transcript.svg"
                title="Chat transcript"
                id="accordionTranscript"
                parent="#accordionTranscript"
                collapseId="ChatTranscript"
                collapseTarget="#ChatTranscript"
              >
                {/* <!-- Accordion box --> */}

                <div className="d-block mb-4">
                  <label>Agent Steven Paul has joined the conversation</label>
                </div>
                <span className="mb-3 w-10 rounded-pill text-uppercase py-2 px-2 fs-11 d-flex align-items-center justify-content-center bg-hawkes-blue text-royal-blue">
                  05:13:20
                </span>
                <span className="d-block mb-4">
                  <label>
                    <span className="text-primary fw-500">Paige Turner:</span>
                    Hello! Finally found the time to write to you I need your help in creating
                    interactive animations
                  </label>
                </span>

                <span className="mb-3 w-10 rounded-pill text-uppercase py-2 px-2 fs-11 d-flex align-items-center justify-content-center bg-hawkes-blue text-royal-blue">
                  05:00:20
                </span>

                <span className="d-block mb-4">
                  <label>
                    <span className="text-primary fw-500">Paige Turner:</span>
                    Can I send you files?
                  </label>
                </span>
                <span className="mb-3 w-10 rounded-pill text-uppercase py-2 px-2 fs-11 d-flex align-items-center justify-content-center bg-hawkes-blue text-royal-blue">
                  04:13:20
                </span>
                <span className="d-block mt-4">
                  <a href="/#">The visitor has left the conversation</a>
                </span>
                <span className="d-block mb-3 mt-3 text-orange">
                  The conversation is ended (05:19:50)
                </span>
              </AccordionCustom>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobileViewRightSection;
