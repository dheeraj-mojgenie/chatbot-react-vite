import React from 'react';

import SubscriptionLeftItem from './SubscriptionLeftItem';
import useStore from '../store/store';

function SideNav({ listOptions = [], hash = '' }) {
  const { isMobile } = useStore();

  if (hash !== '#plans' && hash !== '#addons' && hash !== '#planupdationlog' && isMobile) {
    return (
      <div className="col-lg-3 subscription-left">
        <div
          className="bg-white shadow-1 rounded p-4 scroll-custom"
          style={{ height: 'calc(100vh - 146px)' }}
        >
          <div className="d-flex align-items-center gap-2">
            <h4 className="m-0 fw-500 fs-16px text-primary">Lists</h4>
          </div>
          <div className="mt-3">
            <ul>
              {listOptions.map((e) => (
                <SubscriptionLeftItem
                  key={e.id}
                  text={e.text}
                  pathId={e.pathId}
                  active={hash === e.pathId}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }
  if (!isMobile) {
    return (
      <div className="col-lg-3 subscription-left">
        <div
          className="bg-white shadow-1 rounded p-4 scroll-custom"
          style={{ height: 'calc(100vh - 146px)' }}
        >
          <div className="d-flex align-items-center gap-2">
            <h4 className="m-0 fw-500 fs-16px text-primary">Lists</h4>
          </div>
          <div className="mt-3">
            <ul>
              {listOptions.map((e) => (
                <SubscriptionLeftItem
                  key={e.id}
                  text={e.text}
                  pathId={e.pathId}
                  active={hash === e.pathId}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }
}

export default SideNav;
