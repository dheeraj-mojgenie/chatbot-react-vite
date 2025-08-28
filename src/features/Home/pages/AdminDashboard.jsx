import React from 'react';
import Layout from '../../../common/layout';

function AdminDashboard({ title = '', favIcon = '', sideNavIcon = '' }) {
  return (
    <Layout title={title} headerTitle={title} favIcon={favIcon} sideNavIcon={sideNavIcon}>
      <div className="wrapper  d-flex flex-column flex-lg-row gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit scroll-custom">
        <div className="h-100 w-100 bg-white rounded">
          <div className="d-flex align-items-center justify-content-center flex-column p-4 h-100">
            <img className="mt-n5" src="/assets/under-construction.svg" alt="" />
            <h4 className="text-center fw-500 fs-15px mt-3">Dashboard is under Developement</h4>
            <p className="text-center text-secondary fs-12px">
              Page will active once the development completed
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AdminDashboard;
