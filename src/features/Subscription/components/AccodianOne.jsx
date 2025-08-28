/* eslint-disable eqeqeq */
import React from 'react';

function AccodianOne({ features, index, activeAccodian, setActiveAccodian }) {
  const ClickHandler = () => {};
  const HeaderClickHandler = (e) => {
    e.target.previousElementSibling.children[0].click();
  };

  return (
    <div
      className="p-10px rounded mb-2 plan-detail-accodian"
      style={{
        border: `1px solid ${
          activeAccodian == index ? 'rgb(100, 93, 246)' : 'rgb(195, 206, 233)'
        } `,
      }}
      key={index}
      id={index}
    >
      <div
        onClick={() => {
          if (activeAccodian === index) {
            if (activeAccodian !== '') {
              setActiveAccodian('');
            } else {
              setActiveAccodian(index);
            }
          } else {
            setActiveAccodian(index);
          }
        }}
      >
        <div
          className=" d-flex align-items-center gap-2 cursor-pointer"
          style={{ flexBasis: '100%' }}
        >
          <button
            type="button"
            className="fs-13px fw-500 m-0 accodian-header bg-white border-0"
            onClick={ClickHandler}
          >
            {!(activeAccodian == index) && (
              <img className="accodian-image" src="/assets/accodian-plus.svg" alt="" />
            )}
            {activeAccodian == index && (
              <img className="accodian-image" src="/assets/accodian-minus.svg" alt="" />
            )}
          </button>
          <div className="fw-medium" onClick={HeaderClickHandler}>
            {features?.attributes?.category_name}
          </div>
        </div>
      </div>
      <div className={`subscription-accodian-content   ${activeAccodian == index ? '' : 'd-none'}`}>
        <ul className="d-flex flex-wrap mt-2 mb-3">
          {features?.features?.map((item, i) => (
            <li className="mt-3 d-flex align-items-center gap-3" key={i}>
              <span className="d-inline-block subscription-accodian-content-item-disc" />
              <span>{item?.attributes?.feature_name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AccodianOne;
