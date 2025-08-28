import React from 'react';
import Layout from '../../../../common/layout';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import DefaultRolesList from './DefaultRolesList';
import CustomRoleList from './CustomRoleList';

function RolesAndPermissions() {
  return (
    <Layout title="comm voice" headerTitle="Settings" favIcon="/favicon-voice.ico">
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
              <div className="d-flex gap-2 left-mob">
                <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                  <a href="/comm-telephony/" className="d-flex justify-content-center">
                    <img src="/assets/leftback.svg" alt="" />
                  </a>
                </div>
                <div className="roles-top">
                  <h5 className="fs-16px fw-500 d-flex gap-2">
                    <a href="/comm-telephony/" className="d-block d-lg-none">
                      <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                    </a>{' '}
                    Roles Management
                  </h5>
                  <p className="mb-0 text-secondary">
                    Manage Roles and create custom roles based on the fetaures
                  </p>
                </div>
              </div>
              <div className="equal-pad scroll-custom pb-3 scroll-roles">
                <div className="d-flex justify-content-between align-items-center mt-lg-4 mt-0 mt-sm-4 mb-4 row">
                  <div className="col-lg-4 col-sm-7 col-12">
                    <SearchWithBorder placeholderText="Search role" />
                  </div>
                  <div className="col-lg-8 col-sm-5 col-12 mt-4 mt-lg-0 mt-sm-0 text-end">
                    <div className="d-flex">
                      {' '}
                      <a
                        href="/comm-telephony/new-custom-role/"
                        id="newCustomRole"
                        className="btn bg-black fw-medium fs-14px text-white px-3 py-12px "
                      >
                        New custom role
                      </a>
                    </div>
                  </div>
                  <div />
                </div>

                {/* <!-- tab starts --> */}
                <div className="nav-setting">
                  <ul
                    className="nav nav-setting-tab nav-tabs d-flex flex-wrap mb-0 list-unstyled"
                    id="myTab"
                    role="tablist"
                  >
                    <li className="nav-item" role="presentation">
                      <a
                        href="#/"
                        className="nav-setting-link nav-link active"
                        id="allRoles"
                        data-bs-toggle="tab"
                        data-bs-target="#all"
                        type="button"
                        role="tab"
                        aria-controls="all"
                        aria-selected="true"
                      >
                        <span> All Roles</span>
                      </a>
                    </li>
                    <li className="nav-item" role="presentation">
                      <a
                        href="#/"
                        className="nav-setting-link nav-link"
                        id="defaltRole"
                        data-bs-toggle="tab"
                        data-bs-target="#defalt"
                        type="button"
                        role="tab"
                        aria-controls="defalt"
                        aria-selected="true"
                      >
                        <span> Default Roles</span>
                      </a>
                    </li>
                    <li className="nav-item" role="presentation">
                      <a
                        href="#/"
                        className="nav-setting-link nav-link"
                        id="sms-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#sms"
                        type="button"
                        role="tab"
                        aria-controls="sms"
                        aria-selected="false"
                      >
                        <span> Custom Roles</span>
                      </a>
                    </li>
                  </ul>

                  <div className="tab-content nav-tab-content" id="myTabContent">
                    <div
                      className="tab-pane  mt-25 fade show active"
                      id="all"
                      role="tabpanel"
                      aria-labelledby="allRoles"
                    >
                      <DefaultRolesList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Organization admin"
                        readCount="14"
                        writeCount="14"
                        permissionsLink="/comm-telephony/organization-admin/"
                      />
                      <DefaultRolesList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Product admin"
                        readCount="11"
                        writeCount="11"
                        permissionsLink="/comm-telephony/product-admin/"
                      />
                      <DefaultRolesList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Supervisor"
                        readCount="5"
                        writeCount="5"
                        permissionsLink="/comm-telephony/supervisor/"
                      />
                      <DefaultRolesList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Agent"
                        readCount="3"
                        writeCount="3"
                        permissionsLink="/comm-telephony/agent/"
                      />
                      <CustomRoleList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Custom role 1"
                        readCount="10"
                        writeCount="10"
                        permissionsLink="/comm-telephony/custom-role/"
                      />
                      <CustomRoleList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Custom role 2"
                        readCount="5"
                        writeCount="2"
                        permissionsLink="#"
                      />
                      <CustomRoleList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Custom role 3"
                        readCount="5"
                        writeCount="5"
                        permissionsLink="#"
                      />
                      <CustomRoleList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Custom role 4"
                        readCount="3"
                        writeCount="3"
                        permissionsLink="#"
                      />
                    </div>

                    <div
                      className="tab-pane fade  mt-25"
                      id="defalt"
                      role="tabpanel"
                      aria-labelledby="defaltRole"
                    >
                      <DefaultRolesList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Organization admin"
                        readCount="14"
                        writeCount="14"
                        permissionsLink="/comm-telephony/organization-admin/"
                      />
                      <DefaultRolesList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Product admin"
                        readCount="11"
                        writeCount="11"
                        permissionsLink="/comm-telephony/product-admin/"
                      />
                      <DefaultRolesList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Supervisor"
                        readCount="5"
                        writeCount="5"
                        permissionsLink="/comm-telephony/supervisor/"
                      />
                      <DefaultRolesList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Agent"
                        readCount="3"
                        writeCount="3"
                        permissionsLink="/comm-telephony/agent/"
                      />
                    </div>

                    <div
                      className="tab-pane fade  mt-25"
                      id="sms"
                      role="tabpanel"
                      aria-labelledby="sms-tab"
                    >
                      <CustomRoleList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Custom role 1"
                        readCount="10"
                        writeCount="10"
                        permissionsLink="/comm-telephony/custom-role/"
                      />
                      <CustomRoleList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Custom role 2"
                        readCount="5"
                        writeCount="2"
                        permissionsLink="#"
                      />
                      <CustomRoleList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Custom role 3"
                        readCount="5"
                        writeCount="5"
                        permissionsLink="#"
                      />
                      <CustomRoleList
                        rolesIcon="/assets/ChalkboardTeacher.svg"
                        title="Custom role 4"
                        readCount="3"
                        writeCount="3"
                        permissionsLink="#"
                      />
                    </div>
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

export default RolesAndPermissions;
