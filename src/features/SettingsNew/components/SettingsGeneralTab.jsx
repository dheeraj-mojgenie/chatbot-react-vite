import React from 'react';
import ProductTile from './ProductTile';

function SettingsGeneralTab({ data = [], setActiveTab, activeTab }) {
  return (
    <div className="row">
      {data.map((e) => (
        <div className="col-lg-3 col-6 mb-4  " key={e.id}>
          <ProductTile
            id={e.id}
            image={e.img}
            title={e.title}
            description={e.description}
            href={e?.href}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>
      ))}
    </div>
  );
}

export default SettingsGeneralTab;
