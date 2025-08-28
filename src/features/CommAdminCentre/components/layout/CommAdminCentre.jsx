/* eslint-disable react/jsx-no-constructed-context-values */
import React, { useState } from 'react';
import Layout from '../../../../common/layout';
import SideNav from '../common/SideNav';
import TabViewContext from '../../js/TabViewContext';

function CommAdminCentre({ children }) {
  const [tabViewState, setTabViewState] = useState(window.innerWidth > 991);
  const [tabElementViewState, setTabElementViewState] = useState(true);

  const contextValue = {
    tabViewState,
    setTabViewState,
    tabElementViewState,
    setTabElementViewState,
  };

  return (
    <Layout
      headerTitle="Comm Admin Centre"
      title="comm admin centre"
      favIcon="/assets/switcher.svg"
    >
      <div className="bg-gray-bright w-100">
        <div className="scrollbox gap-3 d-flex p-16px p-md-19px mt-66px ms-md-0 ms-lg-65px h-fit">
          <TabViewContext.Provider value={contextValue}>
            {tabViewState ? <SideNav /> : null}
            {tabElementViewState ? children : null}
          </TabViewContext.Provider>
        </div>
      </div>
    </Layout>
  );
}

export default CommAdminCentre;
