import React from 'react';
import Layout from '../../../common/layout';
import SideNav from '../components/SideNav';

function Accounts() {
  return (
    <Layout title="Comm Admin Centre" headerTitle="" favIcon="/favicon.svg">
      <div className="d-flex">
        <SideNav />
      </div>
    </Layout>
  );
}

export default Accounts;
