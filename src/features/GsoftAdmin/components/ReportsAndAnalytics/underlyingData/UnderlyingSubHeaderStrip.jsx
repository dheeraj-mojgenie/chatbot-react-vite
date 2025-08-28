import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchWithBorder from '../../Common/SearchWithBorder';
import DropdownMenu from '../../Common/DropdownMenu';

function UnderlyingSubHeaderStrip({
  title,
  searchTerm,
  setSearchTerm,
  setShowModal,
  handleDropDownItemClick,
}) {
  const navigate = useNavigate();

  const dropdownItems = [
    {
      id: 'export',
      label: 'Export to',
      submenu: [
        { id: 'excel', label: 'Excel', action: 'export_excel' },
        { id: 'pdf', label: 'PDF', action: 'export_pdf' },
        { id: 'csv', label: 'CSV', action: 'export_csv' },
      ],
    },
    {
      id: 'email',
      label: 'Email report as PDF',
      action: 'email_pdf',
    },
    {
      id: 'print',
      label: 'Print',
      action: 'print',
    },
  ];

  return (
    <div className="p-3 py-2 rounded bg-white border shadow-1 underlying-data-header">
      <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap">
        <div className="d-flex align-items-center gap-3">
          <a
            href="#/"
            className="boxed-icon back-url"
            onClick={(e) => {
              e.preventDefault();
              navigate(-1);
            }}
          >
            <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
          </a>
          <h4 className="fs-14px fw-500 m-0">Call Traffic Analysis - {title}</h4>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div>
            <SearchWithBorder
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              clearBtn={() => setSearchTerm('')}
              placeholderText="Search"
            />
          </div>
          <button
            type="button"
            className="boxed-icon"
            onClick={(e) => {
              e.preventDefault();
              setShowModal({ isVisible: true, type: 'chart-filter-canvas' });
            }}
          >
            <img src="/analytics__images/filter-analytics.svg" alt="" />
          </button>
          <div>
            <DropdownMenu
              triggerIcon="/analytics__images/3-dots.svg"
              triggerClass="boxed-icon"
              items={dropdownItems}
              onItemClick={handleDropDownItemClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UnderlyingSubHeaderStrip;
