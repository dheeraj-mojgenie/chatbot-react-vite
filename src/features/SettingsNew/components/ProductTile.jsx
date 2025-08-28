import React from 'react';
import { Link } from 'react-router-dom';

function ProductTile({ id, href, image, title, description, activeTab, setActiveTab }) {
  return (
    <Link
      to={href}
      className="bg-white rounded-2 p-4 d-block product-tile active"
      style={{
        boxShadow: '0px 1px 4px 0px #0000001F',
        height: '100%',
        border:
          parseInt(activeTab?.clikedTab, 10) === parseInt(id, 10)
            ? '1px solid #645df6'
            : '1px solid transparent',
      }}
      onClick={() => {
        setActiveTab({ ...activeTab, clikedTab: id });
      }}
    >
      <img className="" src={image} alt="" />
      <h4
        className={`fs-14px fw-500 my-2 mb-3 mt-4 ${
          parseInt(activeTab?.clikedTab, 10) === parseInt(id, 10) ? '' : 'text-primary'
        }`}
        style={parseInt(activeTab?.clikedTab, 10) === parseInt(id, 10) ? { color: '#645df6' } : {}}
      >
        {title}
      </h4>
      <p className="fs-12px m-0" style={{ color: '#808493' }}>
        {description}
      </p>
    </Link>
  );
}

export default ProductTile;
