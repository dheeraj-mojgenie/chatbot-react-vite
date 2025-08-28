import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { MenuData } from '../../data';
import '../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';

const InvoiceAndPaymentsSidebar = memo(({ active = '', subPage = '' }) => {
  const [openSubmenu, setOpenSubmenu] = useState(false);
  const menuRef = useRef();

  // Automatically open the submenu if the active item is "Accounts"
  useEffect(() => {
    if (active === 'Accounts') {
      setOpenSubmenu(true);
    }
  }, [active]);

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
                    subPage === subItem.name ? 'bg-titan-water color-blue-active' : 'text-primary'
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
    [openSubmenu, subPage]
  );

  return (
    <div>
      <ul>
        {MenuData.map((item) => (
          <li key={item.id}>
            <div>
              {item.name === 'Accounts' ? (
                <span
                  className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded ${
                    active === item.name
                      ? 'bg-titan-water color-blue-active active'
                      : 'text-primary'
                  } cursor-pointer clickable-menu-item position-relative ${item?.name} ${
                    item?.name !== 'Accounts' && 'bg-white'
                  }`}
                  style={{ marginBottom: '1px' }}
                  onClick={(e) => handleMenuClick(e, item.name, !!item.submenu)}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded ${
                    active === item.name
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
  );
});

export default InvoiceAndPaymentsSidebar;
