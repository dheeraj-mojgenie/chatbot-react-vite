/* eslint-disable no-shadow */
/* eslint-disable react/no-this-in-sfc */
import React, { useEffect } from 'react';
import '../../../../../styles/scss/components/metric-filter.scss';

function MetricFilterTabCalls() {
  useEffect(() => {
    const filterTab = document.querySelectorAll('.metric__tab__header li');

    const callContent = document.querySelector('.metric__filter__calls__content');
    const agentContent = document.querySelector('.metric__filter__agent__content');
    const phoneContent = document.querySelector('.metric__filter__phone__content');

    filterTab.forEach((item) => {
      item.addEventListener('click', function () {
        filterTab.forEach((item) => {
          item.classList.remove('active');
        });
        this.classList.add('active');
      });
    });

    filterTab[0].addEventListener('click', () => {
      callContent.classList.remove('d-none');
      agentContent.classList.add('d-none');
      phoneContent.classList.add('d-none');
    });

    filterTab[1].addEventListener('click', () => {
      callContent.classList.add('d-none');
      agentContent.classList.remove('d-none');
      phoneContent.classList.add('d-none');
    });

    filterTab[2].addEventListener('click', () => {
      callContent.classList.add('d-none');
      agentContent.classList.add('d-none');
      phoneContent.classList.remove('d-none');
    });
  });

  return (
    <div className="metric__filter__outer metric__filter__calls__outer">
      <ul className="metric__tab__header">
        <li className="px-3">Calls</li>
      </ul>
      {/* ############### calls content ################## */}
      <ul className="metric__filter__content metric__filter__calls__content p-2">
        <li className="px-3 py-2 rounded cursor-pointer">Callback Time</li>
        <li className="px-3 py-2 rounded cursor-pointer">Hold Time</li>
        <li className="px-3 py-2 rounded cursor-pointer">IVR Time</li>
        <li className="px-3 py-2 rounded cursor-pointer">Handle Time</li>
        <li className="px-3 py-2 rounded cursor-pointer">Talk Time</li>
        <li className="px-3 py-2 rounded cursor-pointer">Wait Time</li>
        <li className="px-3 py-2 rounded cursor-pointer">Duration</li>
      </ul>
      {/* ############### calls content ends ################## */}
    </div>
  );
}

export default MetricFilterTabCalls;
