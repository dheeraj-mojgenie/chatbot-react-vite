import React from 'react';
import { Tooltip } from 'react-tooltip';

import ProgressBar from './ProgressBar';

function AgentType({ title, description, selection, onClick }) {
  return (
    <div className="col-lg-6">
      <div
        className={
          selection === title
            ? 'custom-input-item form-check bg-white rounded cursor-pointer border border-blue-active d-flex flex-column gap-3 px-4 py-4 h-100'
            : 'custom-input-item form-check bg-white rounded cursor-pointer border d-flex flex-column gap-3 px-4 py-4 h-100'
        }
        onClick={() => {
          onClick(title);
        }}
      >
        <div className="d-flex">
          <div>
            <div>
              <h6 className="fw-bold fs-14">{title}</h6>
              <p>{description}</p>
            </div>

            <div className="d-flex gap-5 align-items-center">
              <div>
                <ProgressBar value="6" dataPercentage="30" content="License left out of 15" />
              </div>
              <div>
                <Tooltip
                  id={title}
                  content="Only organization admin have the permissions to purchase"
                  place="top"
                />
                <a
                  href="#/"
                  data-tooltip-id={title}
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                  style={{ opacity: 0.5 }}
                >
                  Purchase
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AgentType;
