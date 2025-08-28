/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/react-in-jsx-scope */
import { useState } from 'react';
import DataContent from './DataContent';
import LayoutContent from './LayoutContent';
import Advanced from './Advanced';
import '../../../../../styles/scss/pages/analytics-dashboard/card-tab.scss';

function CardTab(props) {
  const [dataContent, setDataContent] = useState(true);
  const [layoutContent, setLayoutContent] = useState(false);
  const [advancedContent, setAdvancedContent] = useState(false);

  const DataClickHandler = () => {
    setDataContent(true);
    setLayoutContent(false);
    setAdvancedContent(false);
  };

  const LayoutClickHandler = () => {
    setDataContent(false);
    setLayoutContent(true);
    setAdvancedContent(false);
  };

  const AdvancedClickHandler = () => {
    setDataContent(false);
    setLayoutContent(false);
    setAdvancedContent(true);
  };

  return (
    <div className="">
      <ul
        className="card__tab__header d-flex align-items-center px-3 py3 pt-0"
        style={{ gap: '.7rem' }}
      >
        <li
          className="px-3 py-1 card__tab__btn rounded cursor-pointer active"
          onClick={DataClickHandler}
        >
          Data
        </li>
        <li
          className="px-3 py-1 card__tab__btn rounded cursor-pointer"
          onClick={LayoutClickHandler}
        >
          Layout
        </li>
        <li
          className="px-3 py-1 card__tab__btn rounded cursor-pointer"
          onClick={AdvancedClickHandler}
        >
          Advanced
        </li>
      </ul>
      <div className="scroll-custom card__tab__content__scroll__outer">
        <div
          className={`card__tab__data__content card__tab__content__scroll ${
            dataContent === true ? '' : 'd-none'
          }`}
        >
          <DataContent cancelClass={props.cancelClass} />
        </div>
        <div
          className={`card__tab__layout__content card__tab__content__scroll ${
            layoutContent === true ? '' : 'd-none'
          }`}
        >
          <LayoutContent cancelClass={props.cancelClass} />
        </div>
        <div
          className={`card__tab__advanced__content card__tab__content__scroll ${
            advancedContent === true ? '' : 'd-none'
          }`}
        >
          <Advanced cancelClass={props.cancelClass} />
        </div>
      </div>
    </div>
  );
}

export default CardTab;
