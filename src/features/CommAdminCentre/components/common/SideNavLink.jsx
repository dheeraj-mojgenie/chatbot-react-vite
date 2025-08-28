/* eslint-disable no-unneeded-ternary */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function SideNavLink({ img, active, title, desc, path, onClick }) {
  const [current, setCurrent] = useState(false);

  function checkActive(arr) {
    return arr.filter((e) => window.location.pathname.split('/').indexOf(e) !== -1).length > 0
      ? true
      : false;
  }

  useEffect(() => {
    setCurrent(checkActive(active));
  }, [active]);

  return (
    <Link
      to={path}
      className={`d-flex cursor-pointer common-tab p-23px gap-13px ${
        current ? 'bg-chat-blue' : 'bg-ghost-white-alt-hover'
      }`}
      role={!current ? 'button' : null}
      onClick={window.innerWidth < 991 ? onClick : null}
    >
      <div className="d-flex align-items-center gap-13px align-self-start">
        <div
          className={`rounded-circle bg-blue-light h-d7rem w-d7rem ${!current && 'invisible'}`}
        />

        <div className="w-32px h-32px">
          <img src={img} alt="" />
        </div>
      </div>
      <div className="d-flex flex-column">
        <p className="fs-13px fw-semibold mb-2 text-primary">{title}</p>
        <p className="fs-13px text-secondary mb-0">{desc}</p>
      </div>
    </Link>
  );
}

export default SideNavLink;
