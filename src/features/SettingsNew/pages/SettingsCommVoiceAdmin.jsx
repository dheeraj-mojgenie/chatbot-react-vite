import React, { useEffect, useState } from 'react';
import Layout from '../../../common/layout';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import LandingPageListing from '../components/LandingPageListing';
import {
  isSuperAdminFunction,
  isTenantAdminFunction,
  isTenantUserFunction,
} from '../../../common/helpers/utils';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import {
  CallSettingsMenu,
  PlanBillingMenu,
  SettingsMenu,
} from '../../../common/layout/components/navbars/menu';

function SettingsCommVoiceAdmin() {
  const isTenantUSer = isTenantUserFunction();
  const isTenantAdmin = isTenantAdminFunction();
  const isSuperAdmin = isSuperAdminFunction();

  const [userType, setUserType] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [callSettingsSearchResult, setCallSettingsSearchResult] = useState([]);
  const [settingsSearchResult, setSettingsSearchResult] = useState([]);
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

  function findValuesByNameFromCallSettings() {
    const filteredNamesIn = CallSettingsMenu.filter((obj) => {
      const result = obj.title?.toLowerCase().includes(searchTerm?.toLowerCase());
      return result;
    });

    return filteredNamesIn;
  }

  function findValuesByNameFromSettings() {
    const filteredNamesIn = SettingsMenu.filter((obj) => {
      const result = obj.title?.toLowerCase().includes(searchTerm?.toLowerCase());
      return result;
    });

    return filteredNamesIn;
  }

  function findValuesByNameFromPlanBilling() {
    const filteredNamesIn = PlanBillingMenu.filter((obj) => {
      const result = obj.title?.toLowerCase().includes(searchTerm?.toLowerCase());
      return result;
    });

    return filteredNamesIn;
  }

  const handleSearch = () => {
    const searchResultFromCallSettings = findValuesByNameFromCallSettings();
    setCallSettingsSearchResult(searchResultFromCallSettings);

    const searchResultFromSettings = findValuesByNameFromSettings();
    setSettingsSearchResult(searchResultFromSettings);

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
      title="comm voice"
      headerTitle="Settings"
      // favIcon="/assets/favIcons/favicon-voice.ico"
      // sideNavIcon="/assets/comm-voice-logo.svg"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scroll-custom scroll-landing-admin h-100 commmon-mob-padding">
              <div
                className="top-wrap-common-mob d-flex justify-content-between align-items-center"
                id="telephonyMainHead"
              >
                <div>
                  <div className="d-flex gap-2 align-items-center">
                    {/* <a id="adminBack" href="/settings" className="d-block d-lg-none">
                      <img src="/assets/left-arrow-black.svg" alt="" />
                    </a> */}
                    <p className="mb-0 fs-16px fw-500">Comm Voice Admin</p>
                  </div>

                  <p className="mb-2 mb-lg-4 mt-1">
                    All the configuration of your comm voice application
                  </p>
                </div>
                <div className="col-sm-4 d-none d-sm-block">
                  <SearchWithBorder
                    placeholderText="Search Settings"
                    searchTerm={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    clearBtn={() => {
                      setSearchTerm('');
                    }}
                  />
                </div>
              </div>

              <div className="row">
                <div id="adminMainSec" className="equal-pad">
                  <div className="carrier-pad ps-3 pe-2">
                    <div className="col-lg-4 col-sm-12 mt-2 mt-lg-1 mt-sm-4 mb-4 d-block d-sm-none">
                      <SearchWithBorder
                        placeholderText="Search Settings"
                        searchTerm={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        clearBtn={() => {
                          setSearchTerm('');
                        }}
                      />
                    </div>
                    <h5
                      className={`mb-0 fs-15px mt-sm-4 ${
                        callSettingsSearchResult?.length > 0 ? '' : 'd-none'
                      }`}
                    >
                      Call Settings
                    </h5>

                    <div className="row mt-3">
                      {callSettingsSearchResult?.map((e, index) => (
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
                    <h5
                      className={`mb-3 mt-3 ${settingsSearchResult?.length > 0 ? '' : 'd-none'}`}
                      // style={isTenantUSer ? { display: 'none' } : {}}
                    >
                      Settings
                    </h5>

                    <div className="row">
                      {settingsSearchResult?.map((e, index) => (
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

                    <h5
                      className={`mb-3 mt-3 ${planBillingSearchResult?.length > 0 ? '' : 'd-none'}`}
                      style={isTenantUSer ? { display: 'none' } : {}}
                    >
                      Plan & Billing
                    </h5>

                    <div className="row">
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
                    {callSettingsSearchResult?.length === 0 &&
                      settingsSearchResult?.length === 0 &&
                      planBillingSearchResult.length === 0 && <NoMatchingRecords />}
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

export default SettingsCommVoiceAdmin;
