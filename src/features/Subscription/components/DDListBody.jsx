import React from 'react';
import PlanupdationLogTab from './PlanupdationLogTab';
import AddonsTab from './AddonsTab';
import PlansTab from './PlansTab';
import SideNav from './SideNav';

function ListBody({ listOptions = [], activeLocation }) {
  return (
    <div className="row h-100">
      <SideNav listOptions={listOptions} hash={activeLocation.hash} />

      {activeLocation.hash === '#plans' && <PlansTab />}
      {activeLocation.hash === '#addons' && <AddonsTab />}
      {activeLocation.hash === '#planupdationlog' && <PlanupdationLogTab />}
    </div>
  );
}

export default ListBody;
