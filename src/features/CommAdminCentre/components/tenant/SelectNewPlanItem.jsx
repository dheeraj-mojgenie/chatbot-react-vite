/* eslint-disable react/destructuring-assignment */
import React from 'react';
import '../../../../styles/scss/components/PlanItem.scss';

function SelectNewPlanItem({
  id,
  current,
  heading,
  price,
  freemin,
  agentNumber,
  virtualNumber,
  options,
  loadMore,
  plan,
  setIsModalVisible,
}) {
  return (
    <div
      className={`px-30px py-25px plan-sub-box rounded-3 plan-item h-100 position-relative ${
        current ? 'current' : ''
      }`}
    >
      <h4 className="fs-16px fw-500 mt-3 mt-sm-0 mb-1" style={{ color: '#6777A0' }}>
        {heading}
      </h4>
      <p className="fs-20px fw-bolder mt-0">{price}</p>
      <p className="mt-4 fs-13px fw-500 text-secondary mb-2">Per Month + Pay/min billed Annually</p>
      <p className="mt-3 fw-500 fs-15px">{freemin}</p>
      <ul>
        <li className="fs-13px text-secondary mb-2">
          <span className="fw-500">{agentNumber}</span> Agent{' '}
        </li>
        <li className="fs-13px text-secondary mb-2">
          <span className="fw-500">{virtualNumber}</span> Virtual number{' '}
        </li>
        <li className="fs-13px text-secondary mb-2">
          <span className="fw-500">Unlimited</span> channels
        </li>
      </ul>
      <div className="my-3">
        {current ? (
          <a
            className="subscription-edit-billing-button clickable-billing-btn rounded-2 px-3 py-12px fs-13px fw-500 d-flex align-items-center justify-content-center gap-2 pe-none"
            href="#/"
            style={{ border: '1px solid #8190B7', color: '#8190B7' }}
          >
            <img src="/sub-and-billing/grey-tick.svg" alt="" />
            <span>CURRENT PLAN</span>
          </a>
        ) : (
          <a
            className="subscription-edit-billing-button clickable-billing-btn color-blue-active rounded-2 px-3 py-12px fs-13px fw-500 d-block text-center"
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              setIsModalVisible({ isVisible: true, type: 'change-plan', id });
            }}
          >
            SELECT PLAN
          </a>
        )}
      </div>
      <hr className="mt-4 mb-26px" />
      <p className="m-0 fs-13px fw-500">{plan}</p>
      <ul>
        {options.map((item, index) => (
          <li className="mt-3 d-flex gap-1 align-items-start" key={index}>
            <img className="me-2" src="/sub-and-billing/Check_fill.svg" alt="" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {loadMore === 'true' ? (
        <a
          href="#/"
          className="d-inline-block mt-3"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          Load more
        </a>
      ) : (
        ''
      )}
    </div>
  );
}

export default SelectNewPlanItem;
