/* eslint-disable react/jsx-curly-newline */
import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../../../store/store';

function CompanyGroup({
  companyId = '',
  isActive,
  companyData,
  countrieName,
  iconCountColor = 'lavender-mist',
  setIsModalOpen,
  setSelectedCompanyId,
}) {
  const { setCompanyProfile } = useStore();

  return (
    <div
      className={`hover-effect d-flex align-items-center rounded p-3 gap-13px round ${
        isActive && 'active-company'
      }`}
      role={!isActive ? 'button' : undefined}
      onClick={(e) => {
        e.preventDefault();
        setSelectedCompanyId(companyId);
      }}
    >
      <div className="d-flex flex-column">
        <a
          href="#/"
          className="fs-13px fw-medium mb-0 text-primary group-name"
          onClick={(e) => e.preventDefault()}
        >
          {companyData?.attributes?.name}
        </a>
        <p className="fs-12px  mb-0 text-secondary">{countrieName}</p>
      </div>
      <div className="ms-auto d-flex align-items-center">
        <div
          className={`bg-${iconCountColor} d-flex me-3  align-items-center justify-content-center fs-11px p-2 rounded-pill fw-semibold`}
        >
          <img src="/assets/user-three.svg" className="me-2" alt="" />{' '}
          {companyData?.attributes?.contacts_count}
        </div>
        <div className="dropdown" onClick={(e) => e.stopPropagation()}>
          <a href="#/" className="" data-bs-toggle="dropdown" aria-expanded="false">
            <img src="/assets/vertical-dot.svg" alt="" />
          </a>

          <ul className="dropdown-menu dropdown-menu-group  p-3">
            <li>
              <Link
                to={`/comm-telephony/contact-company-profile/${companyId}`}
                className="dropdown-item py-3 px-4"
                onClick={() => {
                  setCompanyProfile({
                    id: companyId,
                    ...companyData,
                    countrieName,
                  });
                }}
              >
                <img className="me-2 " src="/assets/user-pic.svg" alt="" />
                profile
              </Link>
            </li>
            <li>
              <a
                href="#/"
                className="dropdown-item py-3 px-4"
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen({
                    isVisible: true,
                    type: 'edit-company',
                    id: companyId,
                    data: companyData,
                  });
                }}
              >
                <img className="me-2" src="/assets/download-icon.svg" alt="" />
                Edit company
              </a>
            </li>
            <li>
              <button
                type="button"
                className="dropdown-item py-3 px-4"
                onClick={(e) => e.preventDefault()}
                disabled={companyData?.attributes?.contacts_count === 0}
              >
                <img className="me-2" src="/assets/csv-file.svg" alt="" />
                Export to CSV
              </button>
            </li>
            <li>
              <a
                href="#/"
                className="dropdown-item py-3 px-4"
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen({
                    isVisible: true,
                    type: 'delete-company',
                    id: companyId,
                    title: companyData?.attributes?.name || 'Company',
                  });
                }}
              >
                <img className="me-2" src="/assets/delete.svg" alt="" />
                Delete company
              </a>
            </li>
            <li>
              <a
                href="#/"
                className="dropdown-item py-3 px-4"
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen({
                    isVisible: true,
                    type: 'send-sms-modal',
                    id: companyId,
                    title: companyData?.attributes?.name || 'Company',
                  });
                }}
              >
                <img className="me-2" src="/assets/sms-send.svg" alt="" />
                Send SMS
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CompanyGroup;
