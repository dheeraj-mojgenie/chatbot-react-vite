import React from 'react';

function AgentViewItem({ title, desc, chat }) {
  return (
    <div className="d-flex justify-content-between align-items-center gap-4 bg-white shadow-6 rounded p-3 p-md-4">
      <div className="col-md-3 d-flex d-md-block flex-column flex-md-row gap-3 gap-md-0">
        <div className="d-flex align-items-center gap-4">
          <div>
            <img width={41} height={41} src="/svg/icons/agent.svg" alt="" />
          </div>
          <div className="d-flex flex-column justify-content-between">
            <p className="text-primary fw-medium fs-14px mb-1">{title}</p>
            <p className="text-secondary fs-13px mb-0">{desc}</p>
          </div>
        </div>
        {/* <div className="d-flex d-md-none align-items-center gap-4">
          <div>
            <img width={33} height={33} src="/images/icons/custom-policy.png" alt="" />
          </div>
          <p className="text-blue-active fw-medium fs-13px mb-0">{policy}</p>
        </div> */}
      </div>
      {/* <div className="d-none d-md-flex align-items-center gap-4 col-3">
        <div>
          <img width={33} height={33} src="/images/icons/custom-policy.png" alt="" />
        </div>
        <p className="text-blue-active fw-medium fs-13px mb-0">{policy}</p>
      </div> */}
      <div className="d-flex justify-content-end align-self-start align-self-md-center align-items-md-center gap-3 col-md-3">
        {chat ? (
          <div>
            <img width={19} height={19} src="/svg/icons/chat.svg" alt="" />
          </div>
        ) : (
          ''
        )}
        {/* {mic ? (
          <div>
            <img width={19} height={19} src="/svg/icons/mic.svg" alt="" />
          </div>
        ) : (
          ''
        )}
        {connect ? (
          <div>
            <img width={19} height={19} src="/svg/icons/connect.svg" alt="" />
          </div>
        ) : (
          ''
        )} */}
      </div>
    </div>
  );
}

export default AgentViewItem;
