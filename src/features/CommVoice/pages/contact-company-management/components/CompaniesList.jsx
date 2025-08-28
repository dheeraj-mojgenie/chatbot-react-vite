/* eslint-disable function-paren-newline */
import React, { useEffect, useState } from 'react';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';
import CompanyGroup from './CompanyGroup';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';

function CompaniesList({
  setIsModalOpen,
  companiesData,
  countries,
  selectedCompanyId,
  setSelectedCompanyId,
  isMobileCompaniesList,
  setIsMobileCompaniesList,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCompanies, setFilteredCompanies] = useState([]);

  useEffect(() => {
    const filteredItems = companiesData?.filter((item) =>
      item.attributes?.name?.toLowerCase().includes(searchTerm?.toLowerCase())
    );
    setFilteredCompanies(filteredItems);
  }, [searchTerm, companiesData]);

  const getCountreName = (countryId) => {
    const name = countries?.find((country) => parseInt(country.id, 10) === parseInt(countryId, 10))
      ?.attributes.name;
    return name;
  };

  const MobileMode = window?.innerWidth <= 991 ? isMobileCompaniesList === false : false;

  return (
    <div className={`col-lg-3 col-sm-12 right-sec-voice ${MobileMode ? 'd-none' : ''}`}>
      <div className="bg-tranparent rounded-top border-0 fs-12px p-3 p-xl-3 p-lg-3 p-md-2 p-sm-2 pb-3 mt-3 pe-xl-4 pb-xl-4 pe-2">
        <div className="border-0 shadow-6 rounded bg-white">
          <div className="inbox-telephony-wrapper scroll-custom">
            <div className="p-3 gap-23px">
              <div className="contact-content">
                <div
                  role="button"
                  className={`hover-effect rounded d-flex align-items-center p-3 gap-13px  ${
                    selectedCompanyId?.length === 0 && 'active-company'
                  }`}
                  onClick={() => setSelectedCompanyId('')}
                >
                  <div className="d-flex flex-column">
                    <p className="fs-13px fw-medium mb-0 text-primary group-name">All contacts</p>
                    <p className="fs-12px mb-0 fw-medium text-secondary">All Companies</p>
                  </div>
                  <div className="ms-auto d-flex align-items-center me-3">
                    <div className="bg-lavender-mist d-flex me-3 align-items-center justify-content-center fs-11px p-2 rounded-pill fw-semibold">
                      <img src="/assets/user-three.svg" className="me-2" alt="" />
                      {companiesData?.length || 0}
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex align-items-center mt-4">
                <div className="text-primary fw-medium fs-14px d-flex">
                  <a
                    id="companyBack"
                    className="pe-2 d-block d-lg-none"
                    href="/#"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMobileCompaniesList(false);
                    }}
                  >
                    <img src="/assets/back-full-arrow.svg" alt="" />
                  </a>
                  Companies
                </div>
                <div className="ms-auto">
                  <div data-bs-toggle="tooltip" data-bs-title="Add Company">
                    <a
                      href="/#"
                      className="d-flex gap-2 fs-13px align-items-center"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsModalOpen({
                          isVisible: true,
                          type: 'add-company',
                        });
                      }}
                    >
                      <img src="/assets/addplus.svg" alt="#" /> Add
                    </a>
                  </div>
                </div>
              </div>
              <div id="category-wrap" className="d-flex mb-2">
                <div className="rounded mt-3 w-100">
                  <SearchWithBorder
                    placeholderText="Search Company"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    clearBtn={() => setSearchTerm('')}
                  />
                </div>
              </div>
              {filteredCompanies?.map((company) => (
                <CompanyGroup
                  key={company?.id}
                  companyId={company?.id}
                  isActive={selectedCompanyId === company?.id}
                  companyData={company}
                  countrieName={getCountreName(company?.attributes?.country_id)}
                  setIsModalOpen={setIsModalOpen}
                  setSelectedCompanyId={setSelectedCompanyId}
                />
              ))}
              {filteredCompanies?.length === 0 && <NoMatchingRecords />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompaniesList;
