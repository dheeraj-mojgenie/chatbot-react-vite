import React from 'react';
import SideMenuSuperAdminLink from './SideMenuSuperAdminLink';

function SideMenuSuperAdmin({ active }) {
  return (
    <div className="accordion virtual-accordion p-2" id="accordionVirtual">
      <div className="fw-500 text-primary px-4 pb-2">
        <h6 className="fs-14px">Products</h6>
      </div>

      <SideMenuSuperAdminLink
        name="Comm Chat"
        link="/chat-widget"
        img="comm-chat-side.svg"
        active={active === 0}
      />
      <SideMenuSuperAdminLink
        name="Comm Voice"
        link="/comm-voice-admin"
        img="comm-voice-img-left.svg"
        active={active === 1}
      />
      <SideMenuSuperAdminLink name="Comm Desk" link="#" img="desk-left.svg" active={active === 2} />

      <hr />
      <SideMenuSuperAdminLink
        name="Plan & Billing"
        link="#"
        img="plan-billing.svg"
        active={active === 4}
      />
    </div>
  );
}

export default SideMenuSuperAdmin;
