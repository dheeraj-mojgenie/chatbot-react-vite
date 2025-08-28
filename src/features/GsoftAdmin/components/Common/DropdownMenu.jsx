import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';

function DropdownMenu({
  triggerIcon = '/gsoft-admin-invoice-and-payment/3-dot-horizontal.svg',
  items = [],
  onItemClick = () => {},
  triggerClass = '',
  activeId = '',
  bulkSelectedIds,
}) {
  const [openSubmenuId, setOpenSubmenuId] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const dropdownRef = useRef(null);
  const submenuRefs = useRef({});

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowMenu(false);
      setOpenSubmenuId(null);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMenu = (e) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
    setOpenSubmenuId(null);
  };

  const handleItemClick = (item, e) => {
    e.stopPropagation();

    if (item?.submenu) {
      setOpenSubmenuId(openSubmenuId === item.id ? null : item.id);
    } else {
      if (typeof onItemClick !== 'function') {
        alert('Error: No onItemClick handler provided to DropdownMenu.');
      } else if (!item || !item.id) {
        alert('Error: No valid item provided when calling onItemClick.');
      } else {
        onItemClick(item);
      }

      setShowMenu(false);
      setOpenSubmenuId(null);
    }
  };

  const closeAllMenus = () => {
    setShowMenu(false);
    setOpenSubmenuId(null);
  };

  const ActiveStyle = { backgroundColor: '#ebefff', color: '#645df6', borderRadius: '6px' };

  return (
    <div
      className="dropdown"
      ref={dropdownRef}
      onClick={(e) => e.stopPropagation()}
      style={{ position: 'relative' }}
    >
      <button
        type="button"
        className={`${triggerClass}`}
        aria-expanded={showMenu}
        onClick={toggleMenu}
        style={
          triggerClass === ''
            ? { border: 'none', backgroundColor: 'transparent', padding: '0px' }
            : {}
        }
      >
        <img src={triggerIcon} alt="Menu" />
      </button>

      {showMenu && (
        <ul
          className="dropdown-menu p-2 show"
          style={{
            position: 'absolute',
            right: 0,
            zIndex: 1000,
            marginTop: '2px',
            backgroundColor: '#fff',
            boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          }}
        >
          {items && items.length > 0 ? (
            items?.map((item) => (
              <li key={item.id} style={{ position: 'relative' }}>
                {item.submenu ? (
                  <div className="dropdown-submenu">
                    <button
                      className="dropdown-item px-3 rounded py-2 d-flex align-items-center justify-content-between"
                      type="button"
                      aria-expanded={openSubmenuId === item.id}
                      onClick={(e) => handleItemClick(item, e)}
                    >
                      <span>{item.label}</span>
                      <img
                        src="/call-flows-hours/CaretDown.svg"
                        alt=""
                        style={{
                          transform: `${
                            openSubmenuId === item.id ? 'rotate(0deg)' : 'rotate(-90deg)'
                          } `,
                        }}
                      />
                    </button>
                    {openSubmenuId === item.id && (
                      <ul
                        className="dropdown-menu p-2 show"
                        ref={(el) => {
                          submenuRefs.current[item.id] = el;
                        }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          position: 'absolute',
                          top: '35px',
                          left: '0',
                          zIndex: 1001,
                          backgroundColor: '#fff',
                          maxWidth: 'max-content',
                          width: 'max-content',
                          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
                        }}
                      >
                        {item.submenu.map((subItem) => (
                          <li key={subItem.id}>
                            <button
                              type="button"
                              className="dropdown-item px-3 py-2"
                              onClick={(e) => {
                                handleItemClick(subItem, e);
                                closeAllMenus();
                              }}
                              disabled={subItem?.disabled}
                              style={activeId === subItem.id ? ActiveStyle : {}}
                            >
                              {subItem.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <button
                    className="dropdown-item px-3 py-2"
                    type="button"
                    disabled={Array.isArray(bulkSelectedIds) && bulkSelectedIds.length === 0}
                    onClick={(e) => {
                      handleItemClick(item, e);
                      closeAllMenus();
                    }}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))
          ) : (
            <li>
              <span className="dropdown-item text-muted">No items available</span>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

DropdownMenu.propTypes = {
  triggerIcon: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
      action: PropTypes.string,
      submenu: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
          label: PropTypes.string.isRequired,
          action: PropTypes.string,
        })
      ),
    })
  ),
  onItemClick: PropTypes.func,
  triggerClass: PropTypes.string,
};

DropdownMenu.defaultProps = {
  triggerIcon: '/gsoft-admin-invoice-and-payment/3-dot-horizontal.svg',
  triggerClass: '',
  items: [],
  onItemClick: () => {},
};

export default DropdownMenu;
