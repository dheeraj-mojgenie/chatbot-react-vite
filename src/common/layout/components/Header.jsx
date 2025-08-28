import React, { useRef, useState } from 'react';
import CircularProgressBar from './CircularProgressBar';
import Notifications from './Notifications';
import {
  isSuperAdminFunction,
  isTenantAdminFunction,
  isTenantUserFunction,
} from '../../helpers/utils';
import Social from './Social';
import UserImage from './UserImage';
import DropDown from './DropDown';
import '../../../styles/scss/components/header-dropdown.scss';
import SearchSuggestion from './SearchSuggestion';

function Header({
  title = 'Contacts',
  isMobile,
  setShowSearch,
  setShowMobileSideNav,
  showSearch,
  userDetails,
  headerMobileSearchTerm,
}) {
  const inputRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState();
  const [isInputActive, setIsInputActive] = useState(false);
  const isSuperAdmin = isSuperAdminFunction();
  const isTenantAdmin = isTenantAdminFunction();
  const isTenantUSer = isTenantUserFunction();

  const handleClick = () => {
    setShowSearch(true);
  };

  const handleInputFocus = () => {
    setIsInputActive(true);
  };

  const handleInputBlur = () => {
    setIsInputActive(false);
    setSearchTerm('');
  };
  return (
    <nav
      id="mainHeader"
      className={`shadow-sm nav-header header ms-lg-65 ms-md-0 navbar navbar-expand-lg bg-white position-fixed py-0 px-lg-3 px-md-0 ${
        showSearch && isMobile ? 'd-none' : ''
      }`}
    >
      <div className="container-fluid">
        <div
          className="hamberger"
          href="#/"
          role="button"
          onClick={(e) => {
            e.preventDefault();
            setShowMobileSideNav(true);
          }}
        >
          <svg
            width="36"
            height="32"
            viewBox="0 0 36 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="7"
              y1="7"
              x2="29"
              y2="7"
              stroke="#555555"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="7"
              y1="23"
              x2="29"
              y2="23"
              stroke="#555555"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="7"
              y1="15"
              x2="22"
              y2="15"
              stroke="#555555"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <a
          className="navbar-brand nav-head text-dark-blue fw-bolder fs-sm-14px fs-lg-18px fs-14px"
          href="/#"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          {title}
        </a>
        <div className="d-flex align-items-center justify-content-center ms-auto gap-3">
          <div id="headerSearchWrap">
            <ul className="navbar-nav me-auto mb-lg-0">
              <li>
                <div className="d-flex align-items-center">
                  <form id="myForm2">
                    <a
                      href="/#"
                      className="d-block d-lg-none"
                      id="headerSearchIcon"
                      onClick={(e) => {
                        e.preventDefault();
                        handleClick();
                      }}
                    >
                      <img height="20" width="20" src="/assets/search-form.svg" alt="" />
                    </a>
                    <input
                      ref={inputRef}
                      type="search"
                      className={
                        isInputActive
                          ? 'global-search-header global-search-new d-none d-lg-block global-search-header-focus'
                          : 'global-search-header global-search-new d-none d-lg-block'
                      }
                      placeholder="Navigate to.."
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      onChange={(e) => {
                        setSearchTerm(e?.target?.value);
                      }}
                      value={searchTerm || ''}
                    />
                  </form>
                </div>
                <SearchSuggestion
                  isInputActive={isInputActive}
                  searchTerm={searchTerm || headerMobileSearchTerm}
                />
              </li>
            </ul>
          </div>
          {!isSuperAdmin && <CircularProgressBar value="12" dataPercentage="30" />}
          <ul className="d-flex gap-4 gap-xl-5 gap-lg-5 align-items-center header-right-sec">
            <li>
              <Notifications />
            </li>
            <li className="d-none d-md-block">
              <Social />
            </li>
            <li>
              <UserImage
                imgHeight="4"
                imgWidth="4"
                userDetails={userDetails}
                isSuperAdmin={isSuperAdmin}
                isTenantAdmin={isTenantAdmin}
                isTenantUSer={isTenantUSer}
              />
            </li>
            {!isSuperAdmin && (
              <li className="px-0 d-md-block ps-3 position-relative switcher_li">
                <DropDown />
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
