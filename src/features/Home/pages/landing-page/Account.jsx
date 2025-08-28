import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import Products from './Products';
import { copyToClipboard } from '../../../../common/helpers/utils';

function Account({ domains, modules, domainId, moduleIds = [] }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow-1 rounded mt-3 p-4 me-1">
      <div className="text-primary fs-normal">Account</div>
      <div className="fw-500 text-blue-badge">
        {domains &&
          Object.keys(domains).length > 0 &&
          domains[domainId]?.attributes?.url?.replace(/^https?:\/\//, '')}
        <a
          href="/#"
          data-bs-toggle="tooltip"
          data-bs-placement="top"
          data-bs-original-title="info"
          aria-label="info"
          onClick={(e) => {
            e.preventDefault();
          }}
          data-tooltip-id="tooltip-info"
        >
          <img className="ms-2" src="/assets/info.svg" alt="" />
          <Tooltip id="tooltip-info" content="info" place="top" />
        </a>
        <a
          className="copy-button"
          href="/#"
          onClick={(e) => {
            e.preventDefault();
            copyToClipboard(domains[domainId]?.attributes?.url?.replace(/^https?:\/\//, ''));
          }}
        >
          <img className="ms-2" src="/assets/copy-code.svg" alt="" />
        </a>
      </div>

      <div className="row">
        {moduleIds?.map((module, index) => {
          if (modules && Object.keys(modules).length > 0 && modules[module?.id]) {
            const details = modules[module?.id];
            // if (details?.attributes?.slug === 'chat') {
            //   return (
            //     <div className="col-lg-6 col-sm-12 mt-4" key={index}>
            //       <Products
            //         option={0}
            //         logo="/assets/admin-comm-voice.svg"
            //         productName="Comm Chat"
            //         link="Go to Console"
            //         plan="Change plan"
            //         onClick={(e) => e.preventDefault()}
            //       />
            //     </div>
            //   );
            // }
            if (details?.attributes?.slug === 'telephony') {
              return (
                <div className="col-lg-6 col-sm-12 mt-4" key={index}>
                  <Products
                    option={1}
                    logo="/assets/admin-comm-chat.svg"
                    productName="Comm Voice"
                    link="Continue trial"
                    plan="Purchase"
                    onClick={() => {
                      navigate('/comm-voice-admin/dashboard');
                    }}
                  />
                </div>
              );
            }
            // if (details?.attributes?.slug === 'support') {
            //   return (
            //     <div className="col-lg-6 col-sm-12 mt-4" key={index}>
            //       <Products
            //         option={1}
            //         logo="/assets/admin-comm-desk.svg"
            //         productName="Comm Support"
            //         link="Continue trial"
            //         plan="Purchase"
            //         onClick={(e) => e.preventDefault()}
            //       />
            //     </div>
            //   );
            // }
          }
          return null;
        })}
      </div>
    </div>
  );
}

export default Account;
