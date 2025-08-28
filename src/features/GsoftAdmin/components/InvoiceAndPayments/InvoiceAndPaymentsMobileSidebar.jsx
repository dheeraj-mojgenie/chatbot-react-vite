import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../../../../common/layout';
import useStore from '../../store';
import { MenuData } from '../../data';
import CommonTopbarHeaderStrip from '../Common/CommonTopbarHeaderStrip';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';

const InvoiceAndPaymentsMobileSidebar = memo(() => {
  const { managementDetails } = useStore();
  const navigate = useNavigate();

  const [openSubmenu, setOpenSubmenu] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia('(min-width: 992px)').matches) {
        navigate('/comm-admin-centre/channel');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [navigate]);

  // Automatically open the submenu if the active item is "Accounts"
  useEffect(() => {
    if (managementDetails?.active === 'Accounts') {
      setOpenSubmenu(true);
    }
  }, [managementDetails?.active]);

  // Handle menu item clicks
  const handleMenuClick = useCallback((e, itemName, hasSubmenu) => {
    if (itemName === 'Accounts' && hasSubmenu) {
      setOpenSubmenu((prev) => !prev);
      e.target.classList.add('active');
    } else {
      setOpenSubmenu(false);
    }
  }, []);

  // Close the submenu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isMainMenuItem = MenuData.some(
        (item) => event.target.innerText === item.name && !event.target.closest('.invoice-sub-menu')
      );
      if (menuRef.current && !menuRef.current.contains(event.target) && !isMainMenuItem) {
        setOpenSubmenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);

  // Render submenu items
  const renderSubmenu = useCallback(
    (submenuItems) => {
      if (!submenuItems || !openSubmenu) return null;

      return (
        <div ref={menuRef}>
          <ul className="invoice-sub-menu p-2 pt-0">
            {submenuItems.map((subItem) => (
              <li key={subItem.id}>
                <Link
                  to={subItem.href}
                  className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded ${
                    managementDetails?.subPage === subItem.name
                      ? 'bg-titan-water color-blue-active'
                      : 'text-primary'
                  }`}
                  style={{ marginBottom: '1px' }}
                >
                  {subItem.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      );
    },
    [openSubmenu, managementDetails?.subPage]
  );
  return (
    <Layout
      headerTitle="Settings"
      favIcon="/favicon-admin.ico"
      title="Gsoft Admin"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/gsoft-admin/invoice-and-payments"
    >
      <div
        className="p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
        style={{ padding: '16px', paddingTop: '0' }}
      >
        <CommonTopbarHeaderStrip
          url="/gsoft-admin/invoice-and-payments"
          title="Invoices & Payments"
        />
        <div>
          <div className="row">
            <div className="col-lg-3" id="sidebar">
              <div
                className="p-3 bg-white rounded shadow-1 scroll-custom"
                style={{ height: 'calc(100vh - 142px)' }}
              >
                <div>
                  <h4 className="fs-14px fw-500 mb-3">Manage</h4>
                  <div>
                    <ul>
                      {MenuData.map((item) => (
                        <li key={item.id}>
                          <div>
                            {item.name === 'Accounts' ? (
                              <span
                                className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded ${
                                  managementDetails?.active === item.name
                                    ? 'bg-titan-water color-blue-active active'
                                    : 'text-primary'
                                } cursor-pointer clickable-menu-item position-relative ${
                                  item?.name
                                } ${item?.name !== 'Accounts' && 'bg-white'}`}
                                style={{ marginBottom: '1px' }}
                                onClick={(e) => handleMenuClick(e, item.name, !!item.submenu)}
                              >
                                {item.name}
                              </span>
                            ) : (
                              <Link
                                to={item.href}
                                className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded ${
                                  managementDetails?.active === item.name
                                    ? 'bg-titan-water color-blue-active active'
                                    : 'text-primary'
                                } position-relative`}
                                style={{ marginBottom: '1px' }}
                                onClick={(e) => handleMenuClick(e, item.name, !!item.submenu)}
                              >
                                {item.name}
                              </Link>
                            )}
                            {renderSubmenu(item.submenu)}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
});

export default InvoiceAndPaymentsMobileSidebar;
