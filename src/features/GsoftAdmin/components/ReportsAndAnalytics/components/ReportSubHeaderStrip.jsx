import React from 'react';
import { useNavigate } from 'react-router-dom';
import DropdownMenu from '../../Common/DropdownMenu';

function ReportSubHeaderStrip({ title, setShowModal, handleDropDownItemClick }) {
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
    <div className="subhead-outer">
      <div
        className="analytic__filter__box border-bottom rounded-top bg-white filter-box p-3 py-3 d-flex align-items-center align-items-sm-start align-items-lg-center justify-content-between flex-wrap flex-sm-nowrap"
        style={{ margin: 0 }}
      >
        <a
          href="#/"
          className="d-flex gap-3 align-items-center align-items-top back-url"
          onClick={(e) => {
            e.preventDefault();
            navigate(-1);
          }}
        >
          <div>
            <span className="sunhead-back-arrow ">
              <span>
                <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
              </span>
            </span>
          </div>

          <div className="d-flex align-items-center gap-4 gap-sm-2 gap-md-3">
            <div className="d-flex align-items-center gap-3 gap-sm-2 gap-md-3 flow-renamed-text">
              <div className="d-flex flex-column flex-sm-row">
                <h5 className="fs-15px text-primary fs-14px m-0 fw-500">{title}</h5>
              </div>
            </div>
          </div>
        </a>
        <div
          className="d-flex align-items-center gap-3 subhead-right justify-content-sm-end gap-sm-2 gap-md-3 "
          style={{ display: 'flex', justifyContent: 'end' }}
        >
          <div
            id=""
            onClick={(e) => {
              e.preventDefault();
              setShowModal({ isVisible: true, type: 'chart-filter-canvas' });
            }}
          >
            <span className="analytics-btn analytics-btn-filter filter__card__icons">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <img src="/analytics__images/filter-analytics.svg" alt="" />
              </a>
            </span>
          </div>
          <div id="analyticsCardSettings" className="d-none">
            <span
              className="analytics-btn analytics-btn-card filter__card__icons"
              data-bs-toggle="tooltip"
              data-bs-title="Edit Report"
              data-bs-placement="top"
            >
              <a href="#/">
                <img src="/analytics__images/configuration__edit__icon.svg" alt="" />
              </a>
            </span>
          </div>
          <div className="vr" />
          <div>
            <DropdownMenu
              triggerIcon="/analytics__images/3-dots.svg"
              triggerClass="analytics-btn border-0"
              items={dropdownItems}
              onItemClick={handleDropDownItemClick}
            />
          </div>
          <a href="#/" data-bs-toggle="tooltip" data-bs-title="Help">
            <img src="/analytics__images/info-black.svg" alt="" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default ReportSubHeaderStrip;
