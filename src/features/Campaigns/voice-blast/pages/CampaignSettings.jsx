import React, { useState } from 'react';
import Layout from '../../../../common/layout';
import CalendarTab from '../../../../common/components/common/CalendarTab';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';

const campaignTabs = [
  {
    img: '/assets/channels-tile.svg',
    title: 'Channels',
    link: '/campaigns/channels/voice/',
    desc: 'Integrate channels to simplify the chatting experience.',
  },
  {
    img: '/assets/message-tile.svg',
    title: 'Message templates',
    link: '/campaigns/message-template/sms-template',
    desc: 'Integrate channels to simplify the chatting experience.',
  },
  {
    img: '/assets/api-tile.svg',
    title: 'APIs',
    link: '/campaigns/apis/',
    desc: 'Integrate channels to simplify the chatting experience.',
  },
  {
    img: '/assets/topic-tile.svg',
    title: 'Topics',
    link: '#',
    desc: 'Integrate channels to simplify the chatting experience.',
  },
];

function CampaignSettings() {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredTabs = searchTerm
    ? campaignTabs.filter((tab) => tab.title.toLowerCase().includes(searchTerm.toLowerCase()))
    : campaignTabs;

  return (
    <Layout
      title="Campaigns"
      headerTitle="Campaigns"
      favIcon="/favicon-campaign.ico"
      sideNavIcon="/assets/campaign-logo.svg"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 campaign-outer">
              <div className="col-lg-12 col-sm-12 pe-0 scroll-custom campaign-landing vh-100">
                <div className="p-2">
                  <div className="d-flex flex-column flex-lg-row">
                    <div className="col-lg-9 col-sm-12">
                      <div className="d-flex flex-column mb-0 mb-lg-4">
                        <div className="d-flex justify-content-between">
                          <div>
                            <p className="fs-17px text-primary fw-500 mb-0 d-flex gap-2">
                              Campaign Settings
                            </p>
                          </div>
                          <div />
                        </div>

                        <p className="text-secondary fs-12px mb-0">
                          Manage and configure chat related settings
                        </p>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-12 mt-3 mt-lg-0">
                      <SearchWithBorder
                        placeholderText="Search Settings"
                        searchTerm={searchTerm}
                        onChange={(event) => {
                          setSearchTerm(event.target.value);
                        }}
                        clearBtn={() => {
                          setSearchTerm('');
                        }}
                      />
                    </div>
                  </div>
                  <div className="row">
                    {filteredTabs.map((tab) => (
                      <div key={tab.title} className="col-lg-3 col-sm-6 mt-4 mt-lg-0 d-flex">
                        <CalendarTab
                          img={tab.img}
                          title={tab.title}
                          link={tab.link}
                          desc={tab.desc}
                        />
                      </div>
                    ))}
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

export default CampaignSettings;
