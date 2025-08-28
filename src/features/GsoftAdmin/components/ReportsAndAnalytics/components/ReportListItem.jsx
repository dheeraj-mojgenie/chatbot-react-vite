import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import moment from 'moment/moment';
import DropdownMenu from '../../Common/DropdownMenu';
import useStore from '../../../store';

function ReportListItem({
  listLogoUrl,
  chartpageUrl,
  listName,
  updatedOn,
  isFavorite,
  handleDropDownItemClick,
  handleToggleFavorite,
}) {
  const { setManagementDetails } = useStore();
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
      url: chartpageUrl,
    },
  ];

  return (
    <div className="call__report__list__item d-flex align-items-center justify-content-between p-3 border rounded mb-2 shadow-6">
      <div className="d-flex align-items-center gap-3 call__report__list__item__inner">
        <div>
          <img src={listLogoUrl} alt="" />
        </div>
        <div
          className="call__report__list__item_title_wrap"
          onClick={() => {
            navigate(chartpageUrl);
            setManagementDetails({
              layout: 'chart',
            });
          }}
        >
          <Link
            to={chartpageUrl}
            className="text-primary fs-13px"
            onClick={(e) => e.preventDefault()}
          >
            {listName}
          </Link>
        </div>
      </div>
      <div className="call__report__list__item__inner">
        <span className="text-secondary">Updated on: </span>
        <span>{moment(updatedOn).format('DD-MM-YYYY')}</span>
      </div>
      <div className="d-flex align-items-center gap-4 call__report__list__item__inner">
        <div
          className="star-container"
          data-bs-toggle="tooltip"
          data-bs-placement="top"
          title="Add to favorites"
          onClick={handleToggleFavorite}
        >
          <div className={`star ${isFavorite ? 'active' : ''}`} />
        </div>
        <DropdownMenu
          triggerIcon="/analytics__images/three__dot.svg"
          items={dropdownItems}
          onItemClick={handleDropDownItemClick}
        />
      </div>
    </div>
  );
}

export default ReportListItem;
