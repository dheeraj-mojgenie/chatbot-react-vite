import React from 'react';
import AssignedAgent from './AssignedAgent';
import AssignAnAgent from './AssignAnAgent';
import ResolveAndCreateTicket from './ResolveAndCreateTicket';
import ReopenModalButton from './ReopenModalButton';
import CollpaseRight from './CollpaseRight';
import MobileBackButton from './MobileBackButton';
//
function ChatHeader({
  isAggentAssigned,
  isResolveAndCreateTicket,
  setAssignedToData,
  setIsResolveAndCreateTicket,
  setReopenConversationData,
  selectedSession,
  aggents,
  setIsRightSectionCollapsed,
  isRightSectionCollapsed,
  onMobileView,
  setOnMobileView,
  isHidden = false,
}) {
  return (
    <div className="panel-center-box rounded-top bg-white d-flex align-items-start align-items-md-center flex-row flex-sm-row flex-md-row flex-lg-row p-10px gap-2 justify-content-between astro-XUWVLTT2">
      <div className="d-flex align-items-center gap-md-3 mb-2 mb-lg-0 astro-XUWVLTT2">
        {/* <!-- mobile back button starts--> */}
        <MobileBackButton onMobileView={onMobileView} setOnMobileView={setOnMobileView} />
        {/* <!-- mobile back button ends --> */}

        <div className="astro-XUWVLTT2">
          {/* <a
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="user-btn rounded d-flex align-items-center text-light-dark px-3 py-12px"
          >
            <i className="me-2">
              <span className="position-relative">
                <img
                  className="rounded-circle"
                  src="../../../../public/assets/avatar.png"
                  width="22"
                  height="22"
                  alt="# "
                />
                <img
                  className="rounded-circle position-absolute top-50 start-50 bg-white"
                  // src="/assets/side-messages.svg"
                  alt="# "
                />
              </span>
            </i>
            <span className="d-none d-md-block">{selectedSession?.attributes?.contact_id}</span>
          </a> */}

          <a
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="user-btn rounded d-flex align-items-center text-light-dark px-3 py-12px astro-XUWVLTT2"
          >
            <i className="me-3 astro-XUWVLTT2">
              <span className="position-relative astro-XUWVLTT2">
                <img
                  className="rounded-circle astro-XUWVLTT2"
                  src="../../../../public/assets/avatar.png"
                  width="22"
                  height="22"
                  alt="# "
                />
                <img
                  className="rounded-circle position-absolute bg-white facebook-profile astro-XUWVLTT2"
                  src="../../../../public/assets/side-messages.svg"
                  width="20"
                  height="20"
                  alt="# "
                />
              </span>
            </i>
            <span className="d-none d-md-block astro-XUWVLTT2">
              {selectedSession?.attributes?.contact_id}
            </span>
          </a>
        </div>
      </div>

      <div
        className={`d-flex align-items-center gap-md-0 justify-content-between justify-content-md-evenly w-100 w-lg-auto ${
          isHidden ? 'd-none' : ''
        }`}
      >
        {/* <!-- assigned agent assigned starts--> */}
        <AssignedAgent
          isAggentAssigned={isAggentAssigned}
          selectedSession={selectedSession}
          aggents={aggents}
          onClick={() => {
            setAssignedToData({ isVisible: true });
          }}
        />
        {/* <!-- assigned agent assigned ends--> */}

        {/* <!-- Assign to an agent --> */}
        <AssignAnAgent
          isAggentAssigned={isAggentAssigned}
          selectedSession={selectedSession}
          onClick={() => {
            setAssignedToData({ isVisible: true });
          }}
        />
        {/* <!-- assign to an agent ends--> */}

        {/* <!-- Resolve / create a ticket starts --> */}
        <ResolveAndCreateTicket
          setIsResolveAndCreateTicket={setIsResolveAndCreateTicket}
          selectedSession={selectedSession}
        />
        {/* <!-- Resolve / create a ticket ends --> */}

        {/* <!-- reopen modal button starts --> */}
        <ReopenModalButton
          setReopenConversationData={setReopenConversationData}
          selectedSession={selectedSession}
          isResolveAndCreateTicket={isResolveAndCreateTicket}
        />
        {/* <!-- reopen modal button starts --> */}

        {/* <!-- collpase right starts --> */}
        {onMobileView?.isMobile === false && (
          <CollpaseRight
            setIsRightSectionCollapsed={setIsRightSectionCollapsed}
            isRightSectionCollapsed={isRightSectionCollapsed}
          />
        )}
      </div>
    </div>
  );
}

export default ChatHeader;
