import React from 'react';
import UserListingSearchInbox from './UserListingSearchInbox';
import StatusBadge from '../../../common/components/badges/StatusBadge';
import SuccessBadge from '../../../common/components/badges/SuccessBadge';

function SearchSection() {
  return (
    <div className="inbox-search-list d-none">
      <div className="rounded mt-3">

        <div className="">

          <div className="tab-search mt-3">
            <ul className="nav nav-pills bg-white mb-3 d-flex align-items-center justify-content-between rounded" id="pills-tab-search" role="tablist">
              <li className="nav-item" role="presentation" style={{ width: '50%' }}>
                <button
                  className="w-100 p-3 nav-link search-results search-results-ppl text-primary border-end-0 fw-medium active"
                  id="pills-ticket"
                  data-bs-toggle="pill"
                  data-bs-target="#pills-new-ticket"
                  type="button"
                  role="tab"
                  aria-controls="pills-home"
                  aria-selected="true"
                >

                  <span className="ps-4">People(3)</span>
                </button>
              </li>
              <li className="nav-item" role="presentation" style={{ width: '50%' }}>
                <button
                  className="w-100 p-3 nav-link search-results search-results-con  text-primary border-start-0 fw-medium"
                  id="pills-profile-tab"
                  data-bs-toggle="pill"
                  data-bs-target="#pills-ext-ticket"
                  type="button"
                  role="tab"
                  aria-controls="pills-profile"
                  aria-selected="false"
                >

                  <span className="ps-4">Conversation(3)</span>
                </button>
              </li>

            </ul>

            <div className="tab-content" id="pills-tabContent-search">

              <div
                className="tab-pane fade show  active"
                id="pills-new-ticket"
                role="tabpanel"
                aria-labelledby="pills-home-tab"
              >
                <div className="mt-3 mb-3">
                  <span className="fw-medium text-primary">3</span>
                  {' '}
                  <span className="text-secondary">People found</span>
                </div>
                <div className="shadow-1 mt-3 inbox-search scroll-custom pe-1">
                  <UserListingSearchInbox
                    borderColor="whatsapp"
                    active="chat-blue"
                    subtitle="Welcome to gsoftcomm..."
                    time="1 Min ago"
                    username="Page-tuner"
                    socialMedia="/assets/whatsapp.svg"
                  />
                  <UserListingSearchInbox
                    borderColor="fb"
                    active="white"
                    subtitle="Welcome to gsoftcomm..."
                    time="2 Min ago"
                    username="Amanda123"
                    socialMedia="/assets/facebook.svg"
                  />
                  <UserListingSearchInbox
                    borderColor="whatsapp"
                    active="white"
                    subtitle="Welcome to gsoftcomm..."
                    time="5 Min ago"
                    username="Elieen_d"
                    socialMedia="/assets/whatsapp.svg"
                  />
                  <UserListingSearchInbox
                    borderColor="whatsapp"
                    active="white"
                    subtitle="Welcome to gsoftcomm..."
                    time="5 Min ago"
                    username="Elieen_d"
                    socialMedia="/assets/whatsapp.svg"
                  />
                  <UserListingSearchInbox
                    borderColor="whatsapp"
                    active="white"
                    subtitle="Welcome to gsoftcomm..."
                    time="5 Min ago"
                    username="Elieen_d"
                    socialMedia="/assets/whatsapp.svg"
                  />
                  <UserListingSearchInbox
                    borderColor="whatsapp"
                    active="white"
                    subtitle="Welcome to gsoftcomm..."
                    time="5 Min ago"
                    username="Elieen_d"
                    socialMedia="/assets/whatsapp.svg"
                  />

                </div>

              </div>
              <div className="tab-pane fade" id="pills-ext-ticket" role="tabpanel" aria-labelledby="pills-profile-tab">
                <div className="mt-3 mb-3">
                  <span className="fw-medium text-primary">3 </span>
                  <span className="text-secondary">Conversations found</span>
                  {' '}

                </div>

                <div className="shadow-1 mt-3 inbox-search scroll-custom">
                  <div className="card rounded border-0 position-relative p-4">
                    <div className="d-flex">
                      <div className="card-round d-flex flex-nowrap">
                        <div
                          className="avatar-conv h-6 w-6 d-inline-flex align-items-center justify-content-center text-center text-uppercase position-relative fs-3"
                        />
                      </div>
                      <div className="ps-3 w-100">
                        <div className="d-flex">
                          <div>
                            <a
                              href="/team-inbox/inbox-search-result-details"
                              className=" d-block fw-500 text-primary card-truncate"
                            >
                              <span className="d-inline-block bg-golden-glow p-1 rounded">Tic</span>
                              ket has been created
                            </a>
                            <span
                              className="text-gray-medium fs-12px d-block mt-2 card-truncate"
                            >
                              1 hour ago
                            </span
                            >
                          </div>
                        </div>
                        <div className="d-flex align-items-center mt-3">
                          <StatusBadge title="open" />

                          <a
                            className="text-contrast-blue fs-12 fw-normal bg-transparent align-items-center rounded-pill py-1 px-2 chat-whatsapp ms-auto"
                            href="/#"
                            onClick={(e) => { e.preventDefault(); }}
                          >
                            <i>
                              <img className="me-1" src="/assets/facebook.svg" alt="" />
                            </i>
                            Page-tuner
                          </a
                          >
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className="card card-active rounded border-0 position-relative p-4"
                  >
                    <div className="d-flex">
                      <div className="card-round d-flex flex-nowrap">
                        <div
                          className="avatar-conv h-6 w-6 d-inline-flex align-items-center justify-content-center text-center text-uppercase position-relative fs-3"
                        />
                      </div>
                      <div className="ps-3 w-100">
                        <div className="d-flex">
                          <div>
                            <a
                              href="/team-inbox/inbox-search-result-details"
                              className=" d-block fw-medium text-primary card-truncate"
                            >
                              Ticket has been created
                            </a
                            >
                            <span
                              className="text-gray-medium fs-12px d-block mt-2 card-truncate"
                            >
                              1 hour ago
                            </span
                            >
                          </div>
                        </div>
                        <div className="d-flex align-items-center mt-3">
                          <SuccessBadge title="resolved" />
                          <a
                            className="text-contrast-blue fs-12 fw-normal bg-transparent align-items-center rounded-pill py-1 px-2 chat-whatsapp ms-auto"
                            href="/#"
                            onClick={(e) => { e.preventDefault(); }}
                          >
                            <i>
                              <img className="me-1" src="/assets/whatsapp.svg" alt="" />
                            </i>
                            Page-tuner
                          </a
                          >
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
                {/* <!--/.conversation-wrapper--> */}
              </div>

            </div>

          </div>
        </div>

        {/* <div className="loading text-center mt-3 mb-3">
                <div
                  className="spinner-border text-vampire-gray text-loader spinner-border-sm"
                  role="status"
                >
                  <span className="sr-only">Loading...</span>
                </div> Loading more conversations

              </div> */}
      </div>

    </div>
  );
}

export default SearchSection;
