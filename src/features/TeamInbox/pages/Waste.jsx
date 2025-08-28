import React from 'react';
import moment from 'moment';

import ChatHeader from '../components/ChatHeader';
import RightSection from '../components/RightSection';
import SideNavRight from '../../../common/layout/components/navbars/SideNavRight';

function Waste() {
  const selectedSession = {
    attributes: {
      contact_id: '',
    },
  };
  return (
    <div className="col-lg-9">
      <div className="row h-100">
        <div className="col-12">
          <div className="row content-area pe-1">
            <div id="chat-expand" className="col-lg-8 d-none d-lg-block">
              <div className="panel-center shadow-1 bg-white rounded">
                <ChatHeader
                  assignedToData={moment().format('DD-MM-YYYY HH:mm')}
                  resolveConversationData=""
                  selectedSession={selectedSession}
                  isHidden
                />

                <div className="chat-wrapper p-3 bg-white-lilac mt-1">
                  <div className="chat-section scroll-custom pt-3 px-3" id="messages">
                    <div className="chat-section-chat-area" />
                  </div>
                </div>
              </div>
            </div>
            <RightSection selectedSession="" />

            <div id="collapsed-sidebar" className="col-lg-1 d-none">
              <SideNavRight />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Waste;
