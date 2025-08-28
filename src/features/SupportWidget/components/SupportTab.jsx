import React from 'react';

function SupportTab() {
  return (
    <ul
      className="nav nav-tabs d-flex ps-0 mb-0 col-lg-12"
      id="myTab"
      role="tablist"
    >
      <li className="nav-item pe-4" role="presentation">
        <a
          href="/#"
          onClick={(e) => { e.preventDefault(); }}
          className="nav-calendar-link py-3 px-0 fw-medium nav-link text-primary active"
          id="getStarted"
          data-bs-toggle="tab"
          data-bs-target="#tab-getStarted"
          type="button"
          role="tab"
          aria-controls="getStarted-tab"
          aria-selected="false"
        >
          Get Started
        </a>
      </li>
      <li className="nav-item pe-4" role="presentation">
        <a
          href="/#"
          onClick={(e) => { e.preventDefault(); }}
          className="nav-calendar-link py-3 px-0 fw-medium nav-link text-primary"
          id="configure-tab"
          data-bs-toggle="tab"
          data-bs-target="#tab-configure-tab"
          type="button"
          role="tab"
          aria-controls="call"
          aria-selected="true"
        >
          Configuration
        </a>
      </li>
      <li className="nav-item pe-4" role="presentation">
        <a
          href="/#"
          onClick={(e) => { e.preventDefault(); }}
          className="nav-calendar-link py-3 px-0 fw-medium nav-link text-primary"
          id="appearance-tab"
          data-bs-toggle="tab"
          data-bs-target="#tab-appearance"
          type="button"
          role="tab"
          aria-controls="call"
          aria-selected="true"
        >
          Appearance
        </a>
      </li>
      <li className="nav-item pe-4" role="presentation">
        <a
          href="/#"
          onClick={(e) => { e.preventDefault(); }}
          className="nav-calendar-link py-3 px-0 fw-medium nav-link text-primary"
          id="embed-code-tab"
          data-bs-toggle="tab"
          data-bs-target="#tab-embed-code"
          type="button"
          role="tab"
          aria-controls="call"
          aria-selected="true"
        >
          Widget embed code
        </a>
      </li>
    </ul>
  );
}

export default SupportTab;
