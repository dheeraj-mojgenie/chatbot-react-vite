import React from 'react';
import Tab from './ExpandedTabComponents/Tab';
import ExpandedTab from './ExpandedTabComponents/ExpandedTab';

function TabSectionExpanded({
  activeType = '',
  title = '',
  listData = [],
  cols = [],
  colKeys = [],
  onChartMinimize,
  onChartExpanded,
  graphsList,
}) {
  return (
    <div id="analytic-graph-expand-section" className="col-lg-12">
      <div className="row p-3 pb-0">
        <ExpandedTab
          title={title}
          listData={listData}
          graphsList={graphsList}
          cols={cols}
          colKeys={colKeys}
          onChartMinimize={onChartMinimize}
        />

        <div className="col-lg-12 p-3 pt-0">
          <div className="p-3 pt-0">
            <div className="row">
              {graphsList?.map((tab) => (
                <Tab
                  key={tab.id}
                  title={tab.title}
                  type={tab.type}
                  cols={tab.columns}
                  activeType={activeType === tab.type ? 'active' : ''}
                  listData={tab?.underlyingData}
                  onChartExpanded={onChartExpanded}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TabSectionExpanded;
