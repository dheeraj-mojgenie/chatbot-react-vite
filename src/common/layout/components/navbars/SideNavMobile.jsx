import React, { useState, useEffect } from 'react';
import '../../../../styles/scss/components/sidenav-admin.scss';
import '../../../../styles/css/mobile-sidenav-animation.css';

import { Link } from 'react-router-dom';
import menu from './menu';

function SideNavMobile({ isMobile, userType, active, showMobileSideNav, closeBtn }) {
  const [isClosing, setIsClosing] = useState(false);

  const handleMenuItemClick = () => {
    setIsClosing(true);
    setTimeout(() => {
      closeBtn();
      setIsClosing(false);
    }, 300);
  };

  useEffect(() => {
    if (showMobileSideNav) {
      setIsClosing(false);
    }
  }, [showMobileSideNav]);

  if (isMobile) {
    return (
      <>
        <div
          className={`offcanvas offcanvas-start bg-dark-blue offcanvas-sidenav ${
            showMobileSideNav && !isClosing
              ? 'show mobile-sidenav-visible'
              : 'mobile-sidenav-hidden'
          }`}
        >
          <div className="offcanvas-header offcanvas-header-title">
            <h5 className="offcanvas-title" id="offcanvasMobileLabel">
              {' '}
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={closeBtn} />
          </div>
          <div className="offcanvas-body">
            <ul className="mobile-menu-list m-0 p-0 list-unstyled">
              {menu?.map((item, index) => (
                <li
                  key={index}
                  className={`mb-3 ${item?.visibility?.includes(userType) ? '' : 'd-none'}`}
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                >
                  <Link
                    to={item?.link}
                    className={`mobile-menu-item rounded ${
                      (
                        active === ''
                          ? item?.activeUrls?.includes(window.location.pathname.replace(/\/$/, ''))
                          : item?.activeUrls?.includes(active)
                      )
                        ? 'active'
                        : ''
                    } d-flex align-items-center gap-3 p-3`}
                    onClick={handleMenuItemClick}
                  >
                    <span>
                      <img
                        src={item?.img}
                        alt={item?.tooltipContent || 'Menu icon'}
                        className="menu-icon"
                      />
                    </span>
                    <span className="fs-14px text-white mobile-menu-text">
                      {item?.tooltipContent}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div
          className={`offcanvas-backdrop fade ${
            showMobileSideNav && !isClosing ? 'mobile-backdrop-visible' : 'mobile-backdrop-hidden'
          }`}
          onClick={closeBtn}
        />
      </>
    );
  }
}

export default SideNavMobile;
