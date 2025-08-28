import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SideMenuLink from './SideMenuLink';
import useStore from '../../store/store';
import { list1, list2 } from '../../data/data';

function SidebarMenuListMobile({ count = 0, activeId = '' }) {
  const { details, setDetails } = useStore();
  const navigate = useNavigate();
  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia('(min-width: 992px)').matches) {
        navigate('/comm-telephony/vendor-management#vendor-plans-and-packages');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [navigate]);

  return (
    <div className="col-lg-3 d-lg-none d-block">
      <div className="h-100 rounded">
        <div className="scroll-custom scroll-carrier">
          <div className="accordion virtual-accordion  rounded" id="accordionVirtual">
            {list1.map((e) => (
              <SideMenuLink
                key={e.id}
                name={e.name}
                link={e.link}
                href={e.href}
                setDetails={setDetails}
                active={activeId !== '' ? e.id === activeId : e.id === details.active}
                onClick={() => {
                  setDetails({
                    title1: e.name,
                    title2: e.sub,
                    count,
                    active: e.id,
                  });
                }}
              />
            ))}

            <div className="accordion-item virtual-item bg-white">
              <h2 className="accordion-header virtual-header">
                <p className="virtual-button-plan  text-primary collapsed fs-15px fw-500 mb-0 mt-2">
                  Plans
                </p>
              </h2>
            </div>
            {list2.map((e) => (
              <SideMenuLink
                key={e.id}
                name={e.name}
                link={e.link}
                href={e.href}
                setDetails={setDetails}
                active={e.id === details.active}
                onClick={() => {
                  setDetails({
                    title1: e.name,
                    title2: e.sub,
                    count,
                    active: e.id,
                  });
                }}
              />
            ))}
          </div>{' '}
        </div>
      </div>
    </div>
  );
}

export default SidebarMenuListMobile;
