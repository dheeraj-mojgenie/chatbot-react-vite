/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import 'react-phone-input-2/lib/bootstrap.css';
import { Country, State } from 'country-state-city';
import CountryList from 'country-list-with-dial-code-and-flag';
import Layout from '../../../../common/layout';
import Input from '../../../../common/components/forms/Input';
import BuyedNumberListGrid from '../../components/virtual-number/BuyedNumberListGrid';
import Pagination from '../../components/virtual-number/common/Pagination';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import { VendorNumberPlanRecordsListWithFilter } from '../../../../common/api-collection/Telephony/VirtualNumber';
import useStore from '../../store/store';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';

function BuyVirtualNumber() {
  const { setSelectedVirtualNumberIds, virtualNumbers, setVirtualNumbers } = useStore();
  const [page, setPage] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [selectedNumbers, setSelectedNumbers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [state, setState] = useState();
  const [countryList, setCountryList] = useState();
  const [countrySearch, setCountrySearch] = useState();
  const [tempFilters, setTempFilters] = useState({
    country: {},
    state: '',
    numberType: 'virtual',
    voiceOrSms: 'Voice',
    numberEndsWith: '',
  });

  const [activeFilters, setActiveFilters] = useState({
    country: {},
    state: '',
    numberType: 'virtual',
    voiceOrSms: 'Voice',
    numberEndsWith: '',
  });

  function getStatesByPhoneCode(phoneCode) {
    const country = Country.getAllCountries().find((c) => c.phonecode === String(phoneCode));
    if (!country) return [];
    return State.getStatesOfCountry(country.isoCode);
  }

  const loadVirtualNumbers = async () => {
    if (!showResults) return;
    setIsLoading(true);
    try {
      const response = await VendorNumberPlanRecordsListWithFilter(
        activeFilters.numberEndsWith,
        page,
        activeFilters.country,
        activeFilters.state
      );

      setVirtualNumbers({
        data: response?.data,
        meta: response?.meta?.pagination,
        normalizedData: normalize(response),
      });
    } catch (error) {
      setVirtualNumbers([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadVirtualNumbers();
  }, [showResults, page, activeFilters]);

  useEffect(() => {
    const List = CountryList.getAll();
    setCountryList(List);
  }, []);

  const updateTempFilter = (key, value) => {
    setTempFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleCountrySelect = (countrieId) => {
    const stateArray = getStatesByPhoneCode(countrieId?.dial_code?.replace('+', ''));
    setState(stateArray);
    setTempFilters((prev) => ({
      ...prev,
      country: countrieId,
    }));
  };

  const handleSearch = () => {
    setActiveFilters({ ...tempFilters });
    setShowResults(true);
    setPage(1);
    setSelectedNumbers([]);
  };

  const handleClear = () => {
    setShowResults(false);
    const defaultFilters = {
      country: {},
      state: '',
      numberType: 'virtual',
      voiceOrSms: 'Voice',
      numberEndsWith: '',
    };
    setTempFilters(defaultFilters);
    setActiveFilters(defaultFilters);
    setSelectedNumbers([]);
    setPage(1);
    setVirtualNumbers([]);
  };

  const handleSelectionChange = (numberId, isSelected) => {
    const updatedNumberIds = isSelected
      ? [...selectedNumbers, parseInt(numberId, 10)]
      : selectedNumbers?.filter((id) => parseInt(id, 10) !== parseInt(numberId, 10));
    setSelectedNumbers(updatedNumberIds);
    setSelectedVirtualNumberIds(updatedNumberIds);
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  return (
    <Layout
      sideNavIcon="/assets/sidenav/comm-voice-logo.svg"
      active="/app/comm-telephony/virtual-number"
      title="comm voice"
      headerTitle="Virtual Number"
      favIcon="/favicon-voice.ico"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
              <div className="d-flex gap-2 left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4">
                <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                  <Link
                    to="/comm-telephony/virtual-number/"
                    className="d-flex justify-content-center"
                  >
                    <img src="/assets/leftback.svg" alt="" />
                  </Link>
                </div>
                <div className="roles-top">
                  <h5 className="fs-16px fw-500 d-flex gap-2">
                    <Link to="/comm-telephony/virtual-number/" className="d-block d-lg-none">
                      <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                    </Link>
                    Buy number
                  </h5>
                  <p className="mb-0 text-secondary">
                    Search and purchase virtual numbers for your communication needs
                  </p>
                </div>
              </div>
              <div className="equal-pad scroll-custom pb-3 scroll-roles-virtual">
                <div className="accordion accordion-custom-right mt-1" id="accordionCompany">
                  <div className="mx-0 mx-sm-1 accordion-item acc-card shadow-6 bg-white border-0 rounded mb-3 p-0 p-sm-2 p-md-2 fs-13px position-relative">
                    <div className="accordion-header bg-white" id="headingUpdate">
                      <a
                        href="#/"
                        className="accordion-button collapsed head d-flex align-items-center bg-white py-2"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseCompany"
                        aria-expanded="false"
                        aria-controls="collapseCompany"
                      >
                        <div className="d-flex align-items-center gap-5">
                          <div className="d-flex align-items-center">
                            <img src="/assets/search-number.svg" className="me-3" alt="" />
                            <span className="text-primary d-block fs-14px fw-500">
                              Search Numbers{' '}
                              <img src="/assets/orange-dot.svg" className="orage-dot" alt="" />
                            </span>
                          </div>
                          {showResults && (
                            <p id="resultText" className="mb-0 text-primary">
                              Search result for number end with{' '}
                              <span className="fw-medium">
                                {activeFilters.numberEndsWith || 'Any'},{' '}
                                {activeFilters.country.name}, {activeFilters.state}
                              </span>
                            </p>
                          )}
                        </div>
                      </a>
                    </div>
                    <div
                      id="collapseCompany"
                      className="accordion-collapse collapse show"
                      aria-labelledby="headingUpdate"
                      data-bs-parent="#accordionCompany"
                    >
                      <div className="accordion-body acc-card-content pt-0">
                        <div className="row align-items-center mt-2">
                          <div className="col-lg-4 col-sm-6 virtual-list-top">
                            <div className="dropdown more">
                              <label className="mb-1">Country</label>
                              <a
                                className="select-box-num select-country-box d-flex align-items-center pe-4 text-primary fs-13px border rounded justify-content-between select-country-box"
                                href="#/"
                                role="button"
                                id="dropdownMenu"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                style={{
                                  borderRadius: '0.4615384615rem',
                                  border: '1px solid #b2bcc8',
                                }}
                              >
                                <div
                                  id="selectedVal"
                                  className="d-inline-block text-white d-flex align-items-center"
                                  style={{ width: 'max-content' }}
                                >
                                  {(tempFilters.country.flag && tempFilters.country.code && (
                                    <>
                                      <span className="pe-2 selected-flag">
                                        {tempFilters.country.flag}
                                      </span>
                                      <span className="selected-country text-secondary">
                                        {`(${tempFilters.country.dial_code})`}{' '}
                                        {tempFilters.country.name}
                                      </span>
                                    </>
                                  )) || (
                                    <span className="selected-country text-secondary">
                                      Select Country
                                    </span>
                                  )}
                                </div>
                                <div>
                                  <img className="ps-2" src="/assets/down-black-arrow.svg" alt="" />
                                </div>
                              </a>

                              <ul
                                id="dropdown-left-status"
                                className="dropdown-menu m-auto dropdown-status rounded shadow-6"
                                aria-labelledby="dropdownMenuLink"
                              >
                                <li className="py-3 px-4">
                                  <SearchWithBorder
                                    placeholderText="Search Country"
                                    searchTerm={countrySearch}
                                    onChange={(e) => setCountrySearch(e.target.value)}
                                    clearBtn={() => setCountrySearch('')}
                                  />
                                </li>

                                <div className="scroll-custom country-scroll">
                                  {countryList
                                    ?.filter((country) =>
                                      (country?.data?.name || '')
                                        .toLowerCase()
                                        .includes((countrySearch || '').toLowerCase())
                                    )
                                    ?.map((country, index) => (
                                      <li key={index}>
                                        <a
                                          className="py-3 px-4 country-item"
                                          href="#/"
                                          onClick={(e) => {
                                            e.preventDefault();
                                            handleCountrySelect(country.data);
                                          }}
                                        >
                                          <span className="pe-2">{country.data?.flag}</span>(
                                          {country.data?.dial_code}) {country.data?.name}
                                        </a>
                                      </li>
                                    ))}
                                </div>
                              </ul>
                            </div>
                          </div>
                          <div className="col-lg-4 col-sm-6 mt-3 mt-lg-0 mt-sm-0">
                            <label className="mb-1">State</label>
                            <select
                              className="form-select bg-white"
                              aria-label="Default select example"
                              value={tempFilters.state || ''}
                              onChange={(e) => updateTempFilter('state', e.target.value)}
                            >
                              <option value="">Select State</option>
                              {state?.map((item) => (
                                <option key={item?.id} value={item?.name}>
                                  {item?.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="col-lg-4 col-sm-6">
                            <label className="mb-3">Number type</label>
                            <div className="d-flex gap-3">
                              <div>
                                <input
                                  id="virtual"
                                  checked={tempFilters.numberType === 'virtual'}
                                  className="radio-tick"
                                  name="agent-group"
                                  type="radio"
                                  onChange={() => updateTempFilter('numberType', 'virtual')}
                                />
                                <label
                                  htmlFor="virtual"
                                  className="radio-tick-label text-primary fw-normal"
                                >
                                  Virtual number
                                </label>
                              </div>
                              <div>
                                <input
                                  id="toll"
                                  checked={tempFilters.numberType === 'toll-free'}
                                  className="radio-tick"
                                  name="agent-group"
                                  type="radio"
                                  onChange={() => updateTempFilter('numberType', 'toll-free')}
                                />
                                <label
                                  htmlFor="toll"
                                  className="radio-tick-label text-primary fw-normal"
                                >
                                  Toll-Free
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="row mt-2">
                          <div className="col-lg-4 col-sm-6 mt-3">
                            <Input
                              label="Number end with (Enter last 3 digits)"
                              id="numberEnd"
                              placeholder="e.g., 849"
                              type="number"
                              disabled={false}
                              value={tempFilters.numberEndsWith}
                              onChange={(e) => updateTempFilter('numberEndsWith', e.target.value)}
                            />
                          </div>
                          <div className="col-lg-4 col-sm-4 mt-3">
                            <label className="mb-1">Voice/SMS</label>
                            <div className="d-flex gap-1 mt-2">
                              <div
                                className={`bg-tropical-blue text-blueberry fw-bolder btn-voice fs-10px voice-sms-role cursor-pointer ${
                                  tempFilters.voiceOrSms === 'Voice' ? 'voice-sms-role-active' : ''
                                }`}
                                onClick={() => updateTempFilter('voiceOrSms', 'Voice')}
                              >
                                Voice
                              </div>
                              <div
                                className={`bg-tropical-blue text-blueberry fw-bolder btn-voice fs-10px voice-sms-role cursor-pointer ${
                                  tempFilters.voiceOrSms === 'SMS' ? 'voice-sms-role-active' : ''
                                }`}
                                onClick={() => updateTempFilter('voiceOrSms', 'SMS')}
                              >
                                SMS
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-4 col-sm-4 mt-3">
                            <div className="setting-buttons d-flex align-items-end mt-3 mt-lg-4">
                              <button
                                type="button"
                                className="btn bg-black fw-medium fs-13px text-white px-4 py-12px"
                                id="searchVirtualNum"
                                onClick={handleSearch}
                              >
                                Search
                              </button>
                              <a
                                href="#/"
                                className="d-flex align-items-center fs-13px justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-4 py-12px ms-3"
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleClear();
                                }}
                              >
                                Clear
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {!showResults && (
                  <div
                    id="noSearchResult"
                    className="d-flex justify-content-center mt-5 mb-5 flex-column align-items-center"
                  >
                    <h6 className="fs-14px fw-500">No filter has been applied</h6>
                    <div>
                      <img src="/assets/no-filter.svg" alt="" />
                    </div>
                  </div>
                )}

                {showResults && (
                  <div id="virtualSearchResult">
                    <div className="d-flex mb-3 mb-lg-1 mb-sm-4 mb-md-4 mt-4 flex-column flex-sm-row justify-content-between align-items-sm-center">
                      <h5 className="fs-13px mb-0 fw-normal">
                        (<span className="fw-500 fs-15px">{virtualNumbers?.data?.length}</span>{' '}
                        numbers available)
                      </h5>
                      <div className="d-flex gap-3 align-items-center mt-lg-0 mt-sm-0 mt-md-0 mt-3 justify-content-between">
                        <p className="mb-0 text-blue-active">
                          {selectedNumbers.length} Numbers selected
                        </p>
                        <Link
                          to="/comm-telephony/purchase-summary/"
                          className={`btn bg-black fw-medium fs-14px text-white px-3 py-12px ${
                            selectedNumbers.length === 0 ? 'disabled' : ''
                          }`}
                          id="proceedBuy"
                          onClick={(e) => selectedNumbers.length === 0 && e.preventDefault()}
                          style={{ pointerEvents: selectedNumbers.length === 0 ? 'none' : 'auto' }}
                        >
                          Proceed to Buy
                        </Link>
                      </div>
                    </div>

                    {isLoading && (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginTop: '10px',
                        }}
                      >
                        <SpinningLoader />
                      </div>
                    )}

                    {!isLoading && virtualNumbers?.data?.length === 0 && (
                      <div className="text-center py-5">
                        <h6 className="fs-14px fw-500">No numbers found matching your criteria</h6>
                        <p className="text-secondary">Try adjusting your filters</p>
                      </div>
                    )}

                    {!isLoading && virtualNumbers?.data?.length > 0 && (
                      <>
                        <div className="table-responsive">
                          <table className="table table-width-mobile">
                            <thead>
                              <tr>
                                <th scope="col">Virtual number</th>
                                <th scope="col">state</th>
                                <th scope="col">Type</th>
                                <th scope="col">Voice/SMS</th>
                                <th scope="col">Monthly cost</th>
                                <th scope="col" />
                              </tr>
                            </thead>
                            <tbody>
                              {virtualNumbers?.data?.map((item) => (
                                <BuyedNumberListGrid
                                  key={item?.id}
                                  buyedNumberId={item?.id}
                                  rolesIcon="/assets/dots-icon.svg"
                                  telNumber={item?.attributes?.number}
                                  countryName={`${
                                    virtualNumbers?.normalizedData?.country?.[
                                      item?.attributes?.country_id
                                    ]?.attributes?.name || ''
                                  } , ${
                                    virtualNumbers?.normalizedData?.state?.[
                                      item?.attributes?.state_id
                                    ]?.attributes?.name || ''
                                  }`}
                                  voiceType={item?.voiceType || '_'}
                                  virtualType={item?.attributes?.type || '_'}
                                  monthlyCost={`$ ${item.monthlyCost || '0'}`}
                                  onSelectionChange={handleSelectionChange}
                                />
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {virtualNumbers?.meta?.total_pages > 1 && (
                          <Pagination
                            handlePagination={handlePaginationFunction}
                            currentPage={virtualNumbers?.meta?.current_page}
                            totalPages={virtualNumbers?.meta?.total_pages}
                            count={virtualNumbers?.meta?.count}
                            perPage={virtualNumbers?.meta?.per_page}
                          />
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default BuyVirtualNumber;
