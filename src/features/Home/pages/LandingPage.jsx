import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import normalize from 'json-api-normalizer';

import { useQuery } from 'react-query';

import Layout from '../../../common/layout';
import { GetUserProfile } from '../../../common/api-collection/TenantUser/Profile';
import {
  GetOrganizationProfile,
  GetSassAdminProfile,
} from '../../../common/api-collection/TenantAdmin/Organization Profile';
import { isSuperAdminFunction, setCustomDataToLS } from '../../../common/helpers/utils';
import { GetAccounts } from '../../../common/api-collection/TenantAdmin/Accounts';
import ProductsListingTenant from './landing-page/ProductsListingTenant';
import ReadMoreLess from './landing-page/ReadMoreLess';
import ButtonBlack from './landing-page/ButtonBlack';
import Account from './landing-page/Account';

function LandingPage({ title = '', favIcon = '', sideNavIcon = '' }) {
  const navigate = useNavigate();
  const isSuperAdmin = isSuperAdminFunction();
  const [userProfileData, setUserProfileData] = useState({});
  const [normalizedData, setNormalizedData] = useState();

  const userDetails = useQuery({
    queryKey: ['userdetails'],
    queryFn: () => GetUserProfile(),
  });

  const ProfileHandler = isSuperAdmin ? GetSassAdminProfile : GetOrganizationProfile;

  const organizationDetails = useQuery({
    queryKey: ['organizationrdetails'],
    queryFn: () => ProfileHandler(),
  });

  const accountsList = useQuery({
    queryKey: ['accountsList'],
    queryFn: () => GetAccounts(),
  });

  useEffect(() => {
    if (userDetails?.data) {
      setUserProfileData(userDetails?.data);
      setCustomDataToLS('logedUserDetails', userDetails?.data);
    }
  }, [userDetails]);

  useEffect(() => {
    if (accountsList?.data) {
      setNormalizedData(normalize(accountsList?.data));
    }
  }, [accountsList?.data]);

  const startsWithChat = window.location.hostname.startsWith('account-');

  if (window.location.hostname.replace('app.', '') === `auth.${import.meta.env.VITE_DOMAIN}`) {
    navigate('/comm-telephony/');
  } else if (startsWithChat) {
    navigate('/chat-widget');
  } else {
    return (
      <Layout title={title} headerTitle={title} favIcon={favIcon} sideNavIcon={sideNavIcon}>
        <div className="p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
          <div className="row">
            <div className="col-lg-8 col-md-12 col-sm-12 pe-lg-0 w-100">
              <div className="bg-white shadow-1 rounded px-4 py-3 me-1">
                <div className="row d-flex align-items-center">
                  <div className="col-lg-4 col-sm-6 col-12">
                    <div className="d-flex flex-row align-items-center gap-2">
                      <Link to="/comm-admin-centre/profile">
                        <img
                          src={
                            userProfileData?.data?.attributes?.profile_photo_url ||
                            '/assets/landing-user.svg'
                          }
                          alt=""
                        />
                      </Link>
                      <div className="d-flex flex-column">
                        <div>
                          Welcome,{' '}
                          <span className="fw-semibold text-primary">
                            {userProfileData?.data?.attributes?.first_name}&nbsp;
                            {userProfileData?.data?.attributes?.last_name}
                          </span>
                        </div>
                        <div>
                          <div className="fw-semibold d-inline-block px-2 py-1 text-uppercase fs-9 color-dark-grey bg-light-orange-yellow rounded">
                            ORGANIZATION ADMIN
                          </div>
                        </div>
                        <div className="text-blue-active">
                          {userProfileData?.data?.attributes?.email}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4 col-sm-6 col-12 mt-4 mt-lg-0">
                    <div className="d-flex flex-row align-items-center gap-3">
                      <div>
                        <img src="/assets/buildings.svg" alt="" />
                      </div>
                      <div className="d-flex flex-column">
                        <div>
                          <Link to="/comm-admin-centre">
                            <span className="fw-semibold text-primary">
                              {organizationDetails?.data?.data?.attributes?.name}
                            </span>
                          </Link>
                        </div>
                        <div className="fw-normal text-secondary">
                          {window.location.hostname.replace(/^app\./, '')}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4 col-sm-6 col-12 mt-4 mt-lg-0">
                    <div className="d-flex flex-row align-items-center gap-2 float-lg-end">
                      <div className="d-flex flex-nowrap">
                        <div className="d-flex align-items-center justify-content-center rounded-circle bg-contrast-blue h-6 w-6">
                          <img width="25" height="25" src="/assets/bot-white.svg" alt="#" />
                        </div>
                      </div>
                      <div className="d-flex flex-column">
                        <div>
                          <span className="fw-normal text-primary">Lets configure the</span>
                        </div>
                        <a
                          href="#/"
                          className="text-blue-active"
                          onClick={(e) => {
                            e.preventDefault();
                          }}
                        >
                          ChatBot
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {accountsList?.data?.data?.map((account, index) => (
                <Account
                  key={index}
                  domains={normalizedData?.domain}
                  modules={normalizedData?.modules}
                  domainId={account?.relationships?.domain?.data?.id}
                  moduleIds={account?.relationships?.modules?.data}
                />
              ))}

              <div className="bg-white shadow-1 rounded mt-3 p-4 me-1 mb-15px">
                <div className="row">
                  <div className="col-lg-6 col-md-12 col-sm-12">
                    <div className="d-flex flex-column flex-lg-row gap-3">
                      <div>
                        <img
                          className="me-2 rounded w-100 w-lg-auto"
                          src="/assets/whats-new.svg"
                          alt="whats new"
                        />
                      </div>

                      <div className="d-flex flex-column gap-3">
                        <div className="text-blue-active fw-500 text-uppercase">
                          What&apos;s New
                        </div>
                        <div className="text-primary fw-500">Chat grouping feature</div>

                        <ReadMoreLess
                          id="read"
                          text="Lorem ipsum dolor sit amet, consectetur adipisicing elit.Libero fuga facilis vel consectetur quos sapiente deleniti eveniet dolores tempore eos deserunt"
                          moreText="officia quis ab? Excepturi vero tempore minus beatae voluptatem!"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12 col-sm-12 mt-5 mt-md-0 mt-lg-0">
                    <div className="d-flex flex-column flex-lg-row gap-3">
                      <div>
                        <img
                          className="me-2 rounded w-100 w-lg-auto"
                          src="/assets/offer.svg"
                          alt="start call"
                        />
                      </div>
                      <div className="d-flex flex-column gap-3">
                        <div className="text-blue-active fw-500 text-uppercase">TODAY’s DEAL</div>
                        <div className="text-primary fw-500">Special Offer on Comm Voice</div>
                        <div className="text-primary fw-normal">
                          Buy Plan work $200.00 today get discount upto 50%.
                          <span className="fw-500"> Offer end</span> in
                          <span className="font-500">24 hours</span>
                        </div>
                        <div>
                          <ButtonBlack onClick={() => {}} text="Purchase" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-12 col-sm-12 d-none">
              <div className="bg-white shadow-1 rounded mt-3 mt-lg-0 px-2 me-1 landing-fixed-box mb-5 pt-4 pb-40px h-100">
                <h6 className="text-primary fw-500 fs-16px ps-3">Experience other products</h6>
                <p className="text-secondary fw-normal fs-12px mb-2 ps-3">5 items available</p>
                <div
                  className="scroll-custom px-3"
                  style={{ maxHeight: 'calc(100vh - 100px )', overflowY: 'scroll' }}
                >
                  <div className="scrollbox-content">
                    <div
                      className="gs-product-listing"
                      style={{ maxHeight: 'calc(100vh - 186px)' }}
                    >
                      <ProductsListingTenant
                        logo="/tenant/comm-voice.svg"
                        name="Comm Voice"
                        desc="Provide voice, SMS support to clients."
                        onClick={() => {
                          navigate('/comm-voice-admin/dashboard');
                        }}
                      />
                      <div className="mt-4 visibility-hidden" style={{ height: '1px' }} />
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

  return <Navigate to="/comm-telephony" />;
}

export default React.memo(LandingPage);
