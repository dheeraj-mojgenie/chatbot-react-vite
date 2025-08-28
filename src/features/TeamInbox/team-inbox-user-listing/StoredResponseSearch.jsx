import React from 'react';

function StoredResponseSearch({ title, desc }) {
  return (
    <div className="d-flex mt-3">
      <li>
        <div className="d-flex align-items-start gap-5 mb-0" role="button">
          <div className="d-flex flex-column justify-content-start align-item-start float-start">
            <h5 className="fs-12px fw-medium">{title}</h5>
            <p className="fw-normal fs-14px text-secondary overflow-hidden ">{desc}</p>
          </div>
          <div className="ms-auto">
            <button type="button" className="btn bg-black fw-medium fs-14px text-white px-2 py-2">
              Insert
            </button>
          </div>
        </div>
        <div>
          <div className="more-text d-block">
            <details>
              <summary />
              <ul className="sr-view-more">
                <li className="d-flex align-items-center text-primary">
                  <span className="bg-contrast-blue p-1 h-1 w-1 d-flex rounded-circle me-2" />
                  <span>&nbsp;</span>
                  create a Bot with a name
                </li>

                <li className="d-flex align-items-center text-primary">
                  <span className="bg-contrast-blue p-1 h-1 w-1 d-flex rounded-circle me-2" />
                  Set up a Bot appearance
                </li>
              </ul>
            </details>
          </div>
        </div>
      </li>
    </div>
  );
}

export default StoredResponseSearch;
