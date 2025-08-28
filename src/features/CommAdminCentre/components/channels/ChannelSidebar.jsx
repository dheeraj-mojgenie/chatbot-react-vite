import React from 'react';
import { Link } from 'react-router-dom';
import { MenuData } from './data';

function ChannelSidebar({ active = '' }) {
  return (
    <div>
      <h4 className="fs-14px fw-500 mb-3">Manage</h4>
      <div>
        <div>
          <ul>
            {MenuData.map((item, index) => (
              <li key={index}>
                {active === item.name ? (
                  <span
                    className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded clickable-menu-item ${
                      active === index ? 'bg-titan-water color-blue-active' : 'text-primary'
                    }`}
                    style={{ marginBottom: '1px' }}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    to={item.url}
                    className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded ${
                      active === index ? 'bg-titan-water color-blue-active' : 'text-primary'
                    }`}
                    style={{ marginBottom: '1px' }}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ChannelSidebar;
