import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../../../../common/layout';
import useStore from '../../store';
import { TenantSidebarList } from './data';
import TenantHeaderStrip from './CommonTopbarHeaderStrip';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/components/custom-toast.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';

function CommonTenantManageMobileSidebar() {
  const { managementDetails } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia('(min-width: 992px)').matches) {
        navigate('/comm-admin-centre/tenant');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [navigate]);

  return (
    <Layout
      headerTitle="Gsoft admin"
      favIcon="/assets/favIcons/favicon-voice.ico"
      title="comm voice"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/comm-admin-centre/tenant-management"
    >
      <div
        className="_p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
        style={{ paddingInline: '1.2307692308rem', paddingTop: 0 }}
      >
        <TenantHeaderStrip />
        <div>
          <div className="row">
            <div className="col-lg-3" id="sidebar">
              <div
                className="p-4 bg-white rounded shadow-1 scroll-custom"
                style={{ height: 'calc(100vh - 142px)' }}
              >
                <div>
                  <h4 className="fs-14px fw-500 mb-3">Manage</h4>
                  <div>
                    <Link to="/comm-admin-centre/add-tenant" className="button__black mb-2 w-100">
                      Add Tenant
                    </Link>
                  </div>
                  <div>
                    <ul>
                      {TenantSidebarList?.map((item, index) => (
                        <li key={index}>
                          <Link
                            to={item.href}
                            className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded ${
                              managementDetails?.active === item.id
                                ? 'bg-titan-water color-blue-active'
                                : 'text-primary'
                            }`}
                            style={{ marginBottom: '1px' }}
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default CommonTenantManageMobileSidebar;
