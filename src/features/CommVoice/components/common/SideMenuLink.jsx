import React from 'react';
import { Link } from 'react-router-dom';

function SideMenuLink({ href, active, onClick, name }) {
  return (
    <div className="accordion-item virtual-item ">
      <h2 className="accordion-header virtual-header fw-normal">
        <Link
          to={href}
          // href={href}
          className={`virtual-button collapsed ${active === true ? 'bg-pattens-blue' : null}`}
          role={active !== true ? 'button' : null}
          onClick={onClick}
        >
          <img className="pe-2" src="/assets/check-list.svg" alt="" /> {name}
        </Link>
      </h2>
      {/* <Link to="#my">x</Link> */}
    </div>
  );
}

export default SideMenuLink;
