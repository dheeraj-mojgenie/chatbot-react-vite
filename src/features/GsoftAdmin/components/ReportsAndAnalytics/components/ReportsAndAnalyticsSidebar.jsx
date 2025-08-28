import React from 'react';
import { Link } from 'react-router-dom';
import { ReportsMenuList } from '../../../data';
import '../../../../../styles/scss/pages/analytics-dashboard/sidebar_items.scss';
import useStore from '../../../store';

function ReportsAndAnalyticsSidebar({ active = '', isMobile }) {
  const { managementDetails, setManagementDetails } = useStore();

  const handleAciveKey = (tab) => {
    if (isMobile && active === tab) {
      setManagementDetails({ ...managementDetails, activeTab: !managementDetails?.activeTab });
    } else {
      setManagementDetails({ ...managementDetails, activeTab: true });
    }
  };
  return (
    <>
      <h4 className="m-0 mb-3 fs-15px fw-500">Reports</h4>

      {ReportsMenuList?.map((item) => (
        <Link to={item.href} key={item.id || item.name}>
          <div
            className={`sidebar__item__accodian bg-lily-white-hover p-3 py-10px rounded mt-1 ${
              active === item.name ? 'bg-lily-white' : ''
            }`}
            onClick={() => {
              handleAciveKey(item.name);
            }}
          >
            <div className="sidebar__item__accodian__header d-flex align-items-center gap-2">
              <div className="menu__icon">
                <img src={`/analytics__images/${item.image}`} alt={item.name} />
              </div>
              <span
                className={`fs-13px fw-normal m-0 fs-normal text-primary cursor-pointer ${
                  active === item.id ? 'sidebar__item__accodian__header_item' : ''
                }`}
              >
                {item.name}
              </span>
            </div>
          </div>
        </Link>
      ))}

      {/* <Link to="/gsoft-admin/reports/documentation" onClick={(e) => e.preventDefault()}>
        <div className="sidebar__item__accodian bg-lily-white-hover p-3 py-10px rounded mt-1">
          <div className="sidebar__item__accodian__header d-flex
           align-items-center gap-2 justify-content-between">
            <div className="d-flex align-items-center gap-2">
              <div className="menu__icon">
                <img src="/analytics__images/info__icon.svg" alt="Documentation" />
              </div>
              <span className="fs-13px fw-normal m-0 fs-normal
               text-primary cursor-pointer sidebar__item__accodian__header_item">
                Documentation
              </span>
            </div>
            <img src="/analytics__images/external__link__icon.svg" alt="External link" />
          </div>
        </div>
      </Link> */}
    </>
  );
}

export default ReportsAndAnalyticsSidebar;
