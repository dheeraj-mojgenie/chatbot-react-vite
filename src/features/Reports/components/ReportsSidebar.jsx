import React from 'react';
import { Link } from 'react-router-dom';
import SidebarItems from './SidebarItems';

function ReportsSidebar({ type = '', activeTab, setActiveTab }) {
  const menu = [
    {
      mainMenu: 'Call Reports',
      menuUrl: '#call-reports',
      image: '/assets/call__report__icon__small__new.svg',
      type: 'call-reports',
    },
    {
      mainMenu: 'SMS Reports',
      menuUrl: '#sms-reports',
      image: '/assets/call__report__icon__small__new.svg',
      type: 'sms-reports',
    },
    {
      mainMenu: 'Favorite Reports',
      menuUrl: '#favourite-reports',
      image: '/assets/favorite__report__icon.svg',
      type: 'favourite-reports',
    },
    // {
    //   mainMenu: 'Documentation',
    //   menuUrl: '',
    //   image: '/assets/info__icon.svg',
    //   type: 'documentation',
    // },
  ];

  const changeActiveTab = (tab) => {
    setActiveTab({ tab, menu: '', active: true });
  };

  return (
    <div className="col-lg-3 analytics__sidebar__wrap__outer">
      <div className="analytics__sidebar__wrap p-3 bg-white rounded shadow-1">
        <div className="analytics__sidebar__header d-flex gap-3 align-items-center mb-3">
          <Link to="/settings" className="analytics__sidebar__back__link rounded bg-lavender-web">
            <img src="/campaign/back-small-arrow.svg" alt="" />
          </Link>
          <h4 className="m-0 fs-15px fw-500">Reports</h4>
        </div>
        {menu?.map((e, index) => (
          <SidebarItems
            key={index}
            mainMenu={e.mainMenu}
            menuUrl={e.menuUrl}
            image={e.image}
            type={e.type}
            active={e.menuUrl === type && activeTab?.active}
            changeActiveTab={changeActiveTab}
          />
        ))}
      </div>
    </div>
  );
}

export default ReportsSidebar;
