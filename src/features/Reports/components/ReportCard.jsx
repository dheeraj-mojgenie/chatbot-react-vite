import React from 'react';

function ReportCard({ page = '', head = '', subHead = '', img = '' }) {
  return (
    <a
      href={page}
      role="button"
      className="report-card p-3 d-flex flex-column gap-1 align-items-center justify-content-center"
    >
      <img src={img} alt="" />
      <p className="mb-0  fs-12px fw-medium head">{head}</p>
      <p className="mb-0 text-secondary fs-11px">{subHead}</p>
    </a>
  );
}

export default ReportCard;
