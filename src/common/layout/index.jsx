import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from './components/Header';
import SideNav from './components/navbars/SideNav';
import SideNavMobile from './components/navbars/SideNavMobile';
import {
  getAccountDetails,
  getLogedUserDetails,
  getProfileDetails,
  isSuperAdminFunction,
  isTenantAdminFunction,
  isTenantUserFunction,
} from '../helpers/utils';
import HeaderSearch from './components/HeaderSearch';
import SideNavCustom from './components/SideNavCustom';

function Layout({ children, title, headerTitle, favIcon = '', active = '', sideNavIcon = '' }) {
  const isTenantUSer = isTenantUserFunction();
  const isTenantAdmin = isTenantAdminFunction();
  const isSuperAdmin = isSuperAdminFunction();
  const [userType, setUserType] = useState('tenant-user');
  const [favIconUrl, setFavIconUrl] = useState('/assets/favIcons/favicon-voice.ico');
  const [logoUrl, setLogoUrl] = useState('/assets/comm-voice-logo.svg');
  const [logoLink, setLogoLink] = useState('/comm-telephony/call-log');
  const [showSearch, setShowSearch] = useState(false);
  const [onMobileView, setOnMobileView] = useState({
    isMobile: false,
  });
  const [showMobileSideNav, setShowMobileSideNav] = useState(false);

  const getUSerType = () => {
    if (isSuperAdmin) {
      setUserType('super-admin');
      setFavIconUrl('/assets/favIcons/favicon-admin.ico');
      setLogoUrl('/assets/sidenav/admin-image.svg');
      setLogoLink('/landing-page');
    } else if (isTenantAdmin) {
      setUserType('tenant-admin');
      setFavIconUrl('/assets/favIcons/favicon-admin.ico');
      setLogoUrl('/assets/sidenav/admin-g-logo.svg');
      setLogoLink('/landing-page');
    } else if (isTenantUSer) {
      setUserType('tenant-user');
      setFavIconUrl('/assets/favIcons/favicon-voice.ico');
      setLogoUrl('/assets/comm-voice-logo.svg');
      setLogoLink('/landing-page');
    }
    return null;
  };

  useEffect(() => {
    getUSerType();
  }, []);

  const userDetails = {
    data: !isSuperAdmin ? getLogedUserDetails() : null,
    isLoading: false,
    error: null,
  };

  useEffect(() => {
    setOnMobileView({ ...onMobileView, isMobile: window.innerWidth <= 991 });
  }, [window.innerWidth]);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <link rel="icon" type="image/svg+xml" href={favIcon || favIconUrl} />
      </Helmet>

      <main className="page d-flex flex-column position-relative h-100">
        <SideNav
          isMobile={onMobileView?.isMobile}
          userDetails={userDetails}
          organizationDetails={getProfileDetails()}
          accountsList={getAccountDetails()}
          active={active}
          logoUrl={sideNavIcon || logoUrl}
          userType={userType}
          logoLink={logoLink}
        />

        <SideNavCustom
          userDetails={userDetails}
          organizationDetails={getProfileDetails()}
          accountsList={getAccountDetails()}
        />

        <HeaderSearch
          isMobile={onMobileView?.isMobile}
          showSearch={showSearch}
          setShowSearch={setShowSearch}
        />
        <Header
          userDetails={userDetails}
          isMobile={onMobileView?.isMobile}
          showSearch={showSearch}
          setShowSearch={setShowSearch}
          title={headerTitle}
          setShowMobileSideNav={setShowMobileSideNav}
          avatarUrl={
            userDetails?.data?.data?.attributes?.profile_photo_url || '/svg/icons/user-gradient.svg'
          }
        />
        <div>{children}</div>
      </main>
      <SideNavMobile
        showMobileSideNav={showMobileSideNav}
        isMobile={onMobileView?.isMobile}
        userType={userType}
        active={active}
        closeBtn={() => setShowMobileSideNav(false)}
      />
    </>
  );
}

export default React.memo(Layout);
