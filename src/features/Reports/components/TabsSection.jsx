import React from 'react';
import Tab from './Tabs/Tab';
import '../../../styles/scss/pages/analytics-dashboard/analytics_graph.scss';

function TabsSection({ onChartExpanded, isFilterApplied, graphsList }) {
  return (
    <div id="analytic-graph-section" className={isFilterApplied.state ? 'col-lg-8' : 'col-lg-12'}>
      <div className="row p-3">
        {graphsList?.map((tab) => (
          <Tab
            key={tab.id}
            title={tab.title}
            type={tab.type}
            cols={tab.columns}
            listData={tab.underlyingData}
            onChartExpanded={onChartExpanded}
          />
        ))}
      </div>
    </div>
  );
}

export default TabsSection;
