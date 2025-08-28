import React from 'react';

function ResolveAndCreateTicket({ setIsResolveAndCreateTicket, selectedSession }) {
  return (
    <div
      className={`dropdown more ${
        selectedSession?.attributes?.resolver_id || selectedSession?.state === 'resolved'
          ? 'd-none'
          : ''
      }`}
    >
      <a
        href="/#"
        onClick={(e) => {
          e.preventDefault();
        }}
        id="resolveModalBtn"
        data-bs-toggle="dropdown"
        aria-expanded="false"
        className="bg-black d-flex align-items-center text-white px-sm-5 px-10px px-lg-4 py-12px rounded"
      >
        <i className="me-0 me-md-2">
          <span>
            <img className="rounded-circle" src="/assets/check.svg" alt="#" />
          </span>
        </i>
        <span className="d-none d-md-block">Resolve</span>
      </a>
      <ul
        id="dropdownResolve"
        className="dropdown-menu dropdown-menu-end dropdown-resolve mt-2 rounded resolve-dropdown"
        aria-labelledby="dropdownMenuLink"
      >
        <li>
          <a
            className="resolve dropdown-item py-2 px-4"
            href="/#"
            onClick={(e) => {
              e.preventDefault();
              setIsResolveAndCreateTicket({ type: 'resolve', isVisible: true });
            }}
          >
            Resolve
          </a>
        </li>
        <li>
          <a
            href="/#"
            onClick={(e) => {
              e.preventDefault();
              setIsResolveAndCreateTicket({ type: 'resolve_create_ticket', isVisible: true });
            }}
            className="resolve dropdown-item py-2 px-4"
          >
            Resolve & Create Ticket
          </a>
        </li>
      </ul>
    </div>
  );
}

export default ResolveAndCreateTicket;
