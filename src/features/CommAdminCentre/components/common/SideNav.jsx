import React, { useContext } from 'react';
import SideNavLink from './SideNavLink';
import TabViewContext from '../../js/TabViewContext';
// import Users from '../pages/Users';

function SideNav() {
  const { setTabViewState, setTabElementViewState } = useContext(TabViewContext);
  return (
    <div
      id="tabsWrapper"
      className="scrollbox d-xl-block col-md-12 col-sm-12 col-lg-3 bg-white rounded shadow-7 h-100"
    >
      <div className="scrollbox-content min-vh-100 bg-white">
        <div className="d-flex flex-column p-23px">
          <p className="fs-16px fw-medium text-primary mb-0">Comm Admin tools</p>
          <p className="fs-13px text-secondary mb-0">All configurations for entire application.</p>
        </div>
        <hr className="m-0 border-black o-16" />
        <SideNavLink
          active={['profile', 'manage-profile', 'manage-company']}
          title="Profile"
          desc="Provides best channel for the customer to communicate"
          img="/svg/icons/user-gradient.svg"
          path="/comm-admin-centre/profile"
          onClick={() => {
            setTabViewState(false);
            setTabElementViewState(true);
          }}
        />
        <hr className="m-0 border-black o-16" />
        <SideNavLink
          active={['users', 'users-add', 'users-assign', 'users-details', 'users-edit']}
          title="Users"
          desc="Provides best channel for the customer to communicate"
          img="/svg/icons/users-gradient.svg"
          path="/comm-admin-centre/users"
          onClick={() => {
            setTabViewState(false);
            setTabElementViewState(true);
          }}
        />
        <hr className="m-0 border-black o-16" />
        <SideNavLink
          active={['license']}
          title="License"
          desc="Provides best channel for the customer to communicate"
          img="/svg/icons/note-gradient.svg"
          path="/comm-admin-centre/license"
          onClick={() => {
            setTabViewState(false);
            setTabElementViewState(true);
          }}
        />
        <hr className="m-0 border-black o-16" />
        <SideNavLink
          active={['security-settings']}
          title="Security Settings"
          desc="Provides best channel for the customer to communicate"
          img="/svg/icons/shield-gradient.svg"
          path="/comm-admin-centre/security-settings"
          onClick={() => {
            setTabViewState(false);
            setTabElementViewState(true);
          }}
        />
        <hr className="m-0 border-black o-16" />
        <SideNavLink
          active={['/']}
          title="Billing"
          desc="Provides best channel for the customer to communicate"
          img="/svg/icons/dollar-gradient.svg"
          path="/comm-admin-centre/billing"
          onClick={() => {
            setTabViewState(false);
            setTabElementViewState(true);
          }}
        />
        <hr className="m-0 border-black o-16" />
        <SideNavLink
          active={['/']}
          title="Support"
          desc="Provides best channel for the customer to communicate"
          img="/svg/icons/earphone-gradient.svg"
          path="/comm-admin-centre/support"
          onClick={() => {
            setTabViewState(false);
            setTabElementViewState(true);
          }}
        />
      </div>
    </div>
  );
}

export default SideNav;
