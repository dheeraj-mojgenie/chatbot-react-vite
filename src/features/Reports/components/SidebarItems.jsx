import React from 'react';
import { Link } from 'react-router-dom';

function SidebarItems({
  mainMenu = '',
  menuUrl = '',
  image = '',
  type = '',
  active = '',
  changeActiveTab,
}) {
  return (
    <div
      className={`sidebar__item__accodian bg-lily-white-hover p-3 py-10px rounded mt-1 ${
        active ? 'bg-titan-water' : ''
      }`}
    >
      <div className="sidebar__item__accodian__header d-flex align-items-center gap-2 justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <div className="menu__icon">
            <img src={image} alt="" />
          </div>
          {menuUrl !== '' ? (
            <Link
              to={menuUrl}
              className="fs-13px fw-normal m-0 fs-normal text-primary cursor-pointer sidebar__item__accodian__header_item"
              onClick={() => {
                changeActiveTab(type);
              }}
            >
              {mainMenu}
            </Link>
          ) : (
            <Link
              to={menuUrl}
              className="fs-13px fw-normal m-0 fs-normal text-primary cursor-pointer sidebar__item__accodian__header_item"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              {mainMenu}
            </Link>
          )}
        </div>

        {type === 'documentation' && (
          <img src="/assets/external__link__icon.svg" alt="" style={{ cursor: 'pointer' }} />
        )}
      </div>
    </div>
  );
}

export default SidebarItems;
