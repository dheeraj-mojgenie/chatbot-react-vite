import React from 'react';

function UserListingSearchInbox({
  subtitle, time, username, socialMedia, active, borderColor
}) {
  return (
    <div className={`card-list card bg-${active} rounded border-0 position-relative p-3`}>
      <div className="new-message-dot "><i className="card-circle-org dot-height bg-blue float-end mt-1 d-block rounded-circle" /></div>
      <div className="d-flex">
        <div className="card-round d-flex flex-nowrap">

          <div className="avatar h-6 w-6 d-inline-flex align-items-center justify-content-center text-center text  text-uppercase bg-light-blue rounded-circle position-relative fs-3 border-green" />

        </div>
        <div className="ps-3 w-100">
          <div className="d-flex">
            <div>
              <a href="/team-inbox/inbox-search-result-details" className="fs-13px d-block fw-500 text-primary text-truncate card-truncate" data-bs-toggle="tooltip" data-bs-title="Amanda Tunanung">
                Amanda
                <span className="d-inline-block bg-golden-glow p-1 rounded">Tun</span>
                anung
              </a>
              <span className="text-primary fs-12px d-block mt-1 text-truncate card-truncate">{subtitle}</span>
            </div>

          </div>
          <div className="d-flex align-items-center mt-3">
            <span className="card-time fs-12px text-mist-gray fw-normal">{time}</span>
            <a
              className={`text-contrast-blue fs-12 fw-normal bg-transparent align-items-center rounded-pill py-1 px-2 chat-${borderColor} ms-auto`}
              href="/#"
              onClick={(e) => { e.preventDefault(); }}
            >
              <i><img className="me-1" src={socialMedia} alt="" /></i>
              {username}
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default UserListingSearchInbox;
