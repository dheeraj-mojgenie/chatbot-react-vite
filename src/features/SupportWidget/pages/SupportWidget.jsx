import React from 'react';
import Layout from '../../../common/layout';

import TabsInbox from '../../../common/components/common/TabsInbox';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import CalendarTab from '../../../common/components/common/CalendarTab';

function SupportWidget() {
  return (
    <Layout title="comm support" headerTitle="Settings" favIcon="/favicon-support.svg">
      <div className="wrapper ">
        <div className="d-flex">
          <div className="bg-gray-bright w-100 ">
            <div className="d-flex flex-column flex-lg-row gap-3 d-flex flex-column flex-lg-row gap-3 p-16px p-md-19px mt-66px ms-md-0 ms-lg-65px h-fit ">
              <div className="col-lg-3 col-sm-12 bg-white rounded shadow-1 h-max-content panel-left">
                <div className="d-flex flex-column gap-1 p-23px">
                  <p className="fs-14px fw-medium text-primary mb-0">Support admin tools</p>
                  <p className="fs-13px text-secondary mb-0">All settings related to your chat</p>
                </div>
                <hr className="m-0 border-black o-16" />
                <TabsInbox
                  img="/assets/channel-icon.svg"
                  active
                  title="Communications"
                  desc="Manage communication methods in support."
                  path=""
                />
                <hr className="m-0 border-black o-16" />
              </div>
              <div id="chat-expand" className="col-lg-9 col-sm-12 pe-0 pe-lg-3 d-none d-lg-block">
                <div className=" p-23px bg-white shadow-1 rounded h-100">
                  <div className="d-flex flex-column flex-lg-row">
                    <div className="col-lg-9 col-sm-12">
                      <div className="d-flex flex-column">
                        <p className="fs-17px text-primary fw-500 mb-0">Communications</p>
                        <p className="text-secondary fs-12px mb-0">
                          Manage communication methods in support.
                        </p>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-12 mt-3 mt-lg-0">
                      <SearchWithBorder
                        placeholderText="Search Settings"
                        onChange={() => {}}
                        clearBtn={() => {}}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-4 col-sm-12 mt-4 d-flex">
                      <CalendarTab
                        img="/assets/channels.svg"
                        title="Widgets"
                        link="/support-widget/new-widgets/"
                        desc="Embeded communication form and questionare addon to your website"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default SupportWidget;
