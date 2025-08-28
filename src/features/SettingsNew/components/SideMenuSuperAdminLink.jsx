import React from 'react';
import { Link } from 'react-router-dom';

function SideMenuSuperAdminLink({ link, active, img, name }) {
  return (
    <div className="accordion-item virtual-item ">
      <h2 className="accordion-header virtual-header fs-13px">
        <Link
          to={link}
          className={`virtual-button super-admin-button collapsed rounded-3 ${
            active === true ? 'admin-button-active' : null
          }`}
          role={active !== true ? 'button' : null}
        >
          <img className="pe-2" src={`/assets/${img}`} alt="" /> {name}
        </Link>
      </h2>
    </div>
  );
}

export default SideMenuSuperAdminLink;
