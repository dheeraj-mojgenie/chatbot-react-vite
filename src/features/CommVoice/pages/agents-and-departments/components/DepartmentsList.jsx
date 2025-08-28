import React from 'react';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';
import Department from './Department';

function DepartmentsList() {
  return (
    <div className="col-lg-3 col-sm-12 right-sec-voice d-none d-lg-block">
      <div className="bg-tranparent rounded-top border-0 fs-12px p-3 p-xl-3 p-lg-3 p-md-2 p-sm-2 pb-3 mt-3 pe-xl-4 pb-xl-4 pe-3">
        <div className="border-0 shadow-6 rounded bg-white">
          <div className="inbox-telephony-wrapper scroll-custom">
            <div className="p-3 gap-23px">
              <div className="contact-content">
                <div className="hover-effect rounded d-flex align-items-center p-16px gap-13px active-company">
                  <div className="d-flex flex-column">
                    <p className="fs-13px fw-semibold mb-0 text-primary group-name">All agents</p>
                    <p className="fs-12px mb-0 text-secondary">All departments</p>
                  </div>
                  <div className="ms-auto d-flex align-items-center me-3">
                    <div className="bg-lavender-mist d-flex me-3 align-items-center justify-content-center fs-11px p-2 rounded-pill fw-semibold">
                      <img src="/assets/user-three.svg" className="me-2" alt="" />
                      50
                    </div>
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center mt-4">
                <div className="text-primary fw-medium fs-14px d-flex">
                  <a id="companyBack" className="pe-2 d-block d-lg-none" href="#/">
                    <img src="/assets/back-full-arrow.svg" alt="" />
                  </a>{' '}
                  Departments
                </div>
                <div className="ms-auto">
                  <div data-bs-toggle="tooltip" data-bs-title="Add Department">
                    <a
                      href="#/"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#offcanvasAddCompany"
                      className="d-flex gap-2 fs-13px align-items-center"
                    >
                      <img src="/assets/addplus.svg" alt="#" /> Add
                    </a>
                  </div>
                </div>
              </div>
              <div id="category-wrap" className="d-flex mb-3">
                <div className="rounded mt-4 w-100">
                  <SearchWithBorder placeholderText="Search department" />
                </div>
              </div>
              <Department
                active={false}
                iconBgColor="indigo-100"
                title="Accounts"
                subTitle="Ext. 764239"
                count="10"
                iconCountColor="lavender-mist"
              />

              <Department
                active={false}
                iconBgColor="indigo-100"
                title=" Marketing"
                subTitle="Ext. 764239"
                count="10"
                iconCountColor="lavender-mist"
              />

              <Department
                active={false}
                iconBgColor="indigo-100"
                title="Sales"
                subTitle="Ext. 764239"
                count="5"
                iconCountColor="lavender-mist"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DepartmentsList;
