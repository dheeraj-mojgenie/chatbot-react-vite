import React from 'react';

function SearchSuggestion({ isInputActive, searchTerm }) {
  return (
    <div
      id="search-suggestion"
      className={
        isInputActive && searchTerm?.length > 0
          ? 'search-suggestion d-flex scroll-custom flex-column flex-lg-row bg-white rounded shadow-6 position-absolute top-100'
          : 'search-suggestion d-flex scroll-custom flex-column flex-lg-row bg-white rounded shadow-6 position-absolute top-100 d-none'
      }
    >
      <div>
        <div id="searchResultOuter" className="min-width-530 p-4 bg-white rounded">
          <div className="search-result">
            <h5 className="text-dark fw-normal mb-4 fs-13px">
              Search results{' '}
              <span className="d-inline-block text-mango-orange p-1 rounded">ipsum</span> (10)
            </h5>
            <div className="row">
              <div className="col-md-12">
                <div className="tab-content">
                  <div className="search-contents">
                    <div className="d-flex align-items-center justify-content-between border-bottom pb-2 mb-4">
                      <h6 className="mb-0 fw-bolder">Comm Chat</h6>
                      <a
                        href="/#"
                        className="view-setting"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        View all
                      </a>
                    </div>
                    <div className="d-flex d-flex gap-3 mb-2">
                      <div>
                        <img src="/assets/channel-msg.svg" alt="" />
                      </div>
                      <div>
                        <h6>Customize</h6>
                        <p>
                          Lorem{' '}
                          <span className="d-inline-block text-mango-orange p-1 rounded">
                            ipsum
                          </span>{' '}
                          dolor sit amet, consectetur.
                        </p>
                      </div>
                    </div>
                    <div className="d-flex d-flex gap-3 mb-2">
                      <div>
                        <img src="/assets/channl-search.svg" alt="" />
                      </div>
                      <div>
                        <h6>Channel</h6>
                        <p>
                          Lorem{' '}
                          <span className="d-inline-block text-mango-orange p-1 rounded">
                            ipsum
                          </span>{' '}
                          dolor sit amet, consectetur.
                        </p>
                      </div>
                    </div>
                    <div className="d-flex d-flex gap-3 mb-2">
                      <div>
                        <img src="/assets/Microphone.svg" alt="" />
                      </div>
                      <div>
                        <h6 className="">Comm Voice tuning</h6>
                        <p>
                          Lorem{' '}
                          <span className="d-inline-block text-mango-orange p-1 rounded">
                            ipsum
                          </span>{' '}
                          dolor sit amet, consectetur.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="d-flex align-items-center justify-content-between border-bottom pb-2 mb-4">
                      <h6 className="mb-0 fw-bolder">Comm Voice</h6>
                      <a
                        href="/#"
                        className="view-setting"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        View all
                      </a>
                    </div>
                    <div className="d-flex d-flex gap-3 mb-2">
                      <div>
                        <img src="/assets/account.svg" alt="" />
                      </div>
                      <div>
                        <h6>Forerun Global Solutions</h6>
                        <p>United States of America</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="back-setting d-none">
              <div className="d-flex gap-3 mb-4">
                <div>
                  <a
                    href="/#"
                    className="setting-details"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    <img src="/assets/ArrowLeftb.svg" alt="" /> Back
                  </a>
                </div>
                <div>
                  Search results <b className="text-mango-orange">ipsum</b> (5)
                </div>
              </div>
              <h6 className="border-bottom mb-3 pb-2">Comm voice</h6>
              <div className="d-flex d-flex gap-3 mb-2">
                <div>
                  <img src="/assets/channel-msg.svg" alt="" />
                </div>
                <div>
                  <h6>Stored Responses</h6>
                  <p>
                    Lorem{' '}
                    <span className="d-inline-block text-mango-orange p-1 rounded">ipsum</span>{' '}
                    dolor sit amet, consectetur.
                  </p>
                </div>
              </div>
              <div className="d-flex d-flex gap-3 mb-2">
                <div>
                  <img src="/assets/channl-search.svg" alt="" />
                </div>
                <div>
                  <h6>Channel</h6>
                  <p>
                    Lorem{' '}
                    <span className="d-inline-block text-mango-orange p-1 rounded">ipsum</span>{' '}
                    dolor sit amet, consectetur.
                  </p>
                </div>
              </div>
              <div className="d-flex d-flex gap-3 mb-2">
                <div>
                  <img src="/assets/Microphone.svg" alt="" />
                </div>
                <div>
                  <h6>Comm Voice tuning</h6>
                  <p>
                    Lorem{' '}
                    <span className="d-inline-block text-mango-orange p-1 rounded">ipsum</span>{' '}
                    dolor sit amet, consectetur.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* search results ends */}
        {/* no result found starts */}
        <div className="min-width-530 no-search-result d-none">
          <div className="d-flex justify-content-center align-items-center gap-3 p-4">
            <div>
              <img src="/assets/no-data-icon.svg" alt="" />
            </div>
            <div className="d-flex flex-column">
              <p className="mb-0 fw-medium text-primary fs-15px">Sorry, no matches found!</p>
              <p className="mb-0  text-secondary fs-13px">
                Please check the spelling or try a different keyword.
              </p>
            </div>
          </div>
        </div>
        {/* no result found ends */}
      </div>
    </div>
  );
}

export default SearchSuggestion;
