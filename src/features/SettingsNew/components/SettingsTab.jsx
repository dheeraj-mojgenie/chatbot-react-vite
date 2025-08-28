/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable no-undef */
/* eslint-disable no-nested-ternary */
/* eslint-disable indent */
import React, { useMemo, useState } from 'react';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SettingsGeneralTab from './SettingsGeneralTab';
import '../../../styles/scss/pages/subscription/settings-tab.scss';

const tabs = [
  { id: 1, type: 'general', title: 'General', disable: false },
  { id: 2, type: 'comm-voice', title: 'Comm Voice', disable: false },
  // { id: 3, type: 'comm-chat', title: 'Comm Chat', disable: true },
  // { id: 4, type: 'comm-desk', title: 'Comm Desk', disable: true },
  // { id: 5, type: 'comm-campaign', title: 'Comm Campaign', disable: true },
];

const generalList = [
  {
    id: 1,
    img: '/sub-and-billing/product__tile__img__1.svg',
    title: 'Tenant Management',
    description: 'Manage all the tenants subscribed to Gsoftcomm.',
    href: '/comm-admin-centre/tenant',
  },
  {
    id: 2,
    img: '/sub-and-billing/product__tile__img__2.svg',
    title: 'Invoice & Payment',
    description: 'Manage and configure comm voice application features.',
    href: '/gsoft-admin/invoice-and-payments/',
  },
  {
    id: 3,
    img: '/sub-and-billing/product__tile__img__11.svg',
    title: 'User/Agents',
    description: 'Manage all the tenants subscribed to Gsoftcomm.',
    href: '/comm-telephony/agents-departments',
  },

  {
    id: 4,
    img: '/sub-and-billing/product__tile__img__14.svg',
    title: 'Subscriptions',
    description: 'Manage all the tenants subscribed to Gsoftcomm.',
    href: '/comm-telephony/plans-billing/subscription/#plans',
  },
  {
    id: 5,
    img: '/sub-and-billing/product__tile__img__15.svg',
    title: 'Companies & Contacts',
    description: 'Manage all the tenants subscribed to Gsoftcomm.',
    href: '/comm-telephony/contact-company-management',
  },
  // {
  //   id: 3,
  //   img: '/sub-and-billing/product__tile__img__4.svg',
  //   title: 'Ledger Management',
  //   description: 'Manage and configure comm voice application features.',
  // },
  // {
  //   id: 4,
  //   img: '/admin-sidebar-icons/bar_chart.svg',
  //   title: 'Analytic Dashboard Reports',
  //   description: 'Manage and configure comm voice application features.',
  //   href: '/analytics-dashboard',
  // },
  // {
  //   id: 4,
  //   img: '/sub-and-billing/product__tile__img__6.svg',
  //   title: 'Communication',
  //   description: 'Manage and configure comm voice application features.',
  //   href: '/support-widget',
  // },
  // {
  //   id: 5,
  //   img: '/sub-and-billing/product__tile__img__7.svg',
  //   title: 'Helpdesk',
  //   description: 'Manage and configure comm voice application features.',
  // },
  // {
  //   id: 7,
  //   img: '/sub-and-billing/product__tile__img__12.svg',
  //   title: 'System Settings',
  //   description: 'Manage all the tenants subscribed to Gsoftcomm.',
  // },
  // {
  //   id: 10,
  //   img: '/sub-and-billing/product__tile__img__channel.svg',
  //   title: 'Channels',
  //   description: 'Different channels like virtual numbers, sender ids and more.',
  //   href: '/comm-admin-centre/channel',
  // },
  // {
  //   id: 11,
  //   img: '/sub-and-billing/product__tile__img__2.svg',
  //   title: 'Reports & Analytics',
  //   description: 'Manage and configure comm voice application features.',
  //   href: '/gsoft-admin/reports/',
  // },
];

const commVoiceList = [
  {
    id: 1,
    img: '/sub-and-billing/product__tile__img__19.svg',
    title: 'Call Flows',
    description: 'Design and set up call flows for the customer.',
    href: '/comm-voice-admin/call-flows',
  },
  {
    id: 2,
    img: '/sub-and-billing/product__tile__img__9.svg',
    title: 'Vendor Management',
    description: 'Manage all the tenants subscribed to Gsoftcomm.',
    href: '/comm-telephony/vendor-management#vendor-plans-and-packges',
  },
  // {
  //   id: 2,
  //   img: '/sub-and-billing/product__tile__img__5.svg',
  //   title: 'Template Management',
  //   description: 'Manage and configure comm voice application features.',
  // },
  // {
  //   id: 4,
  //   img: '/sub-and-billing/product__tile__img__13.svg',
  //   title: 'Switch Management',
  //   description: 'Manage all the tenants subscribed to Gsoftcomm.',
  // },
  // {
  //   id: 5,
  //   img: '/sub-and-billing/product__tile__img__16.svg',
  //   title: 'Agent Availability',
  //   description: 'Manage all the tenants subscribed to Gsoftcomm.',
  //   href: '/comm-voice-admin/agent-availability/',
  // },
  // {
  //   id: 6,
  //   img: '/sub-and-billing/product__tile__img__17.svg',
  //   title: 'Voice Library',
  //   description: 'List of all voice files uploaded in the library.',
  //   href: '/comm-voice-admin/voice-library',
  // },
  // {
  //   id: 7,
  //   img: '/sub-and-billing/product__tile__img__18.svg',
  //   title: 'SMS Settings',
  //   description: 'Configure SMS Settings, sender id and more.',
  //   href: '/comm-voice-admin/sms-settings',
  // },
];

function SettingsTab({ setActiveTab, activeTab }) {
  const [searchTerms, setSearchTerms] = useState({
    general: '',
    'comm-voice': '',
    'comm-chat': '',
    'comm-desk': '',
    'comm-campaign': '',
  });

  const dataByType = {
    general: generalList,
    'comm-voice': commVoiceList,
    'comm-chat': [],
    'comm-desk': [],
    'comm-campaign': [],
  };

  const handleSearchChange = (type, value) => {
    setSearchTerms((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const filteredData = useMemo(() => {
    const searchString = searchTerms[activeTab.type]?.toLowerCase() || '';
    return dataByType[activeTab.type].filter((item) =>
      item?.title?.toLowerCase()?.includes(searchString)
    );
  }, [searchTerms, activeTab]);

  return (
    <div>
      <div className="d-flex gap-3 flex-wrap justify-content-between">
        <div>
          <ul className="settings__general__tab__header fs-13px d-flex flex-wrap gap-3">
            {tabs.map((e) => (
              <li
                key={e.id}
                className={`px-3 py-2 rounded ${!e.disable && 'cursor-pointer'} ${
                  activeTab.type === e.type ? 'active' : ''
                }`}
                onClick={() => {
                  if (!e.disable) {
                    setActiveTab(e);
                  }
                }}
                style={
                  e.disable ? { opacity: '70%', cursor: 'not-allowed', userSelect: 'none' } : {}
                }
              >
                {e.title}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div>
            <SearchWithBorder
              placeholderText="Search"
              value={searchTerms[activeTab.type]}
              clearBtn={() => handleSearchChange(activeTab.type, '')}
              onChange={(e) => handleSearchChange(activeTab.type, e?.target?.value)}
            />
          </div>
        </div>
      </div>
      <div className="mt-4">
        {activeTab.type === 'general' && (
          <div>
            <SettingsGeneralTab
              data={filteredData}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          </div>
        )}
        {activeTab.type === 'comm-voice' && (
          <div>
            <SettingsGeneralTab
              data={filteredData}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default SettingsTab;
