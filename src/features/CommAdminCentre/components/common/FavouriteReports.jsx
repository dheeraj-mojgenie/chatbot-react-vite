import React from 'react';
import { Link } from 'react-router-dom';

import '../../../../styles/scss/pages/analytics-dashboard/call-report-list-item.scss';

function FavouriteReports({ image = '', url = '', title = '', creator = '', handleSelectAction }) {
  return (
    <div className="call__report__list__item d-flex align-items-center justify-content-between p-3 rounded mb-2 shadow-6">
      <div className="d-flex align-items-center gap-3 call__report__list__item__inner">
        <div>
          <img src={image} alt="" />
        </div>
        <div className="call__report__list__item_title_wrap">
          <Link to={url} className="text-primary fs-13px">
            {title}
          </Link>
        </div>
      </div>
      <div className="call__report__list__item__inner">
        <span>Created by: </span>
        <span>{creator}</span>
      </div>
      <div className="d-flex align-items-center gap-4 call__report__list__item__inner">
        <div
          className="star-container"
          data-bs-toggle="tooltip"
          data-bs-placement="top"
          title="Remove from favorites"
        >
          <div className="star active" />
        </div>
        <div className="dropdown" data-bs-toggle="tooltip" data-bs-placement="top" title="options">
          <img
            className="cursor-pointer"
            src="/assets/three__dot.svg"
            alt=""
            id="call__report__dropdown__id"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          />
          <ul
            className="dropdown-menu p-2"
            aria-labelledby="call__report__dropdown__id"
            style={{ width: '185px', backgroundColor: 'white' }}
          >
            <li>
              <span
                className="dropdown-item px-3 py-2 cursor-pointer"
                onClick={() => {
                  handleSelectAction('share-report');
                }}
              >
                Share
              </span>
            </li>

            <li>
              <span
                className="dropdown-item px-3 py-2 cursor-pointer"
                onClick={() => {
                  handleSelectAction('schedule-report');
                }}
              >
                Schedule report
              </span>
            </li>
            <li>
              <span
                className="dropdown-item px-3 py-2 cursor-pointer"
                onClick={() => {
                  handleSelectAction('email-report');
                }}
              >
                Email report
              </span>
            </li>

            <li>
              <Link
                className="dropdown-item px-3 py-2 cursor-pointer"
                to="/app/analytics-dashboard/analytics-print/"
              >
                Print
              </Link>
            </li>
            <li>
              <span
                className="dropdown-item px-3 py-2 cursor-pointer"
                id="reset__toast__btn"
                onClick={() => {
                  handleSelectAction('remove-from-favorites');
                }}
              >
                Remove from Favorites
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default FavouriteReports;
