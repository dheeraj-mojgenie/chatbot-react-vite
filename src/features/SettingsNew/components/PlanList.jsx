import React from 'react';

function PlanList({ options }) {
  return (
    <ul>
      {options.map((item, index) => (
        <li className="mt-3" key={index}>
          <img className="me-2" src="/assets/Check_fill.svg" alt="" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default PlanList;
