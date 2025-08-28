import React, { useEffect, useState } from 'react';
import Layout from '../../../common/layout';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import LandingPageListing from '../components/LandingPageListing';
import SideMenuAdmin from '../components/SideMenuAdmin';
import {
  isSuperAdminFunction,
  isTenantAdminFunction,
  isTenantUserFunction,
} from '../../../common/helpers/utils';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function SettingsAdmin() {
  const isTenantUSer = isTenantUserFunction();
  const isTenantAdmin = isTenantAdminFunction();
  const isSuperAdmin = isSuperAdminFunction();

  const [userType, setUserType] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [planBillingSearchResult, setPlanBillingSettingsSearchResult] = useState([]);

  const getUSerType = () => {
    if (isSuperAdmin) {
      setUserType('super-admin');
    } else if (isTenantAdmin) {
      setUserType('tenant-admin');
    } else if (isTenantUSer) {
      setUserType('tenant-user');
    }
    return null;
  };
  const PlanBillingMenu = [
    {
      img: '/assets/subscription-icon.svg',
      title: 'Subscriptions',
      link: '/super-admin/all-subcriptions/',
      desc: 'Manage your subscription plan, bills and invoices.',
      visibility: ['super-admin', 'tenant-admin', 'tenant-user'],
    },
    {
      img: '/assets/invoic.svg',
      title: 'Invoice & Payments',
      link: '/comm-telephony/customer-admin/plan-billing/invoice-and-payments/',
      desc: 'Manage payment method for the system payments.',
      visibility: ['super-admin', 'tenant-admin', 'tenant-user'],
    },
    {
      img: '/assets/wallet.svg',
      title: 'Wallet',
      link: '#',
      desc: 'Manage your fund balance and add funds to it.',
      visibility: ['super-admin', 'tenant-admin', 'tenant-user'],
    },
  ];

  function findValuesByNameFromPlanBilling() {
    const filteredNamesIn = PlanBillingMenu.filter((obj) => {
      const result = obj.title?.toLowerCase().includes(searchTerm?.toLowerCase());
      return result;
    });

    return filteredNamesIn;
  }

  const handleSearch = () => {
    const searchResultFromPlanBilling = findValuesByNameFromPlanBilling();
    setPlanBillingSettingsSearchResult(searchResultFromPlanBilling);
  };

  useEffect(() => {
    handleSearch();
  }, [searchTerm]);

  useEffect(() => {
    getUSerType();
  }, []);

  return (
    <Layout
      title="Admin Settings"
      headerTitle="Admin Settings"
      favIcon="/assets/favIcons/organization_admin_fav.ico"
      sideNavIcon="/assets/sidenav/admin-g-logo.svg"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 commmon-mob-padding">
              <div className="top-wrap-common-mob " id="telephonyMainHead">
                <div className="row">
                  <div className="col-12 col-md-8 col-lg-9">
                    <div className="d-flex gap-2 align-items-center">
                      <a id="adminBack" className="d-block d-lg-none" href="/#">
                        <img src="/assets/left-arrow-black.svg" alt="" />
                      </a>
                      <p className="mb-0 fs-16px fw-500">Gsoft Admin</p>
                    </div>

                    <p className="mb-3 mb-lg-4 mt-2 mt-lg-1">
                      All the configuration of your comm voice application
                    </p>
                  </div>
                  <div className="col-12 col-md-4 col-lg-3">
                    <SearchWithBorder
                      placeholderText="Search"
                      searchTerm={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      clearBtn={() => {
                        setSearchTerm('');
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-12 col-lg-3">
                  <div id="telephonyIndex" className="d-none d-lg-block h-100 shadow-6 rounded">
                    <div className="scroll-custom scroll-landing pt-3">
                      <SideMenuAdmin active={4} />
                    </div>
                  </div>
                </div>

                <div className="col-lg-9 col-sm-12" id="adminMainSec">
                  <div className="scroll-custom scroll-landing carrier-pad ps-3 ps-sm-1">
                    <h5 className="mb-0 fs-14px mt-3 mt-lg-0 mt-sm-4">Plan & Billing</h5>

                    <div className="row mt-3">
                      {planBillingSearchResult?.map((e, index) => (
                        <div
                          className="col-lg-4 col-sm-6 mb-4"
                          key={index}
                          style={e.visibility.includes(userType) ? {} : { display: 'none' }}
                        >
                          <LandingPageListing
                            img={e?.img}
                            title={e?.title}
                            link={e?.link}
                            desc={e?.desc}
                            isVisible={e.visibility.includes(userType)}
                          />
                        </div>
                      ))}
                    </div>
                    {planBillingSearchResult.length === 0 && <NoMatchingRecords />}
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

export default SettingsAdmin;
