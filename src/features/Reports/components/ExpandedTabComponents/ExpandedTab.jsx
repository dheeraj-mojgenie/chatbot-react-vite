import React from 'react';
import ReportHeaderExpand from '../ReportHeaderExpand';
import CallSummaryReportList from '../CallSummaryReportList';

function ExpandedTab({ title = '', listData = [], cols = [], onChartMinimize }) {
  return (
    <div className="analytics-expand-division">
      <div className="bg-white rounded shadow-1 p-3 analytics-expand-graph livecall__status__chart__outer">
        <ReportHeaderExpand title={title} onChartMinimize={onChartMinimize} />
        <div className="table-responsive vendor-plans-table mt-2">
          <table className="table table-width-mobile mb-0">
            <thead>
              <tr>
                {cols?.map((e, index) => (
                  <th key={e.id || index} scope="col">
                    {e}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {listData?.map((e, index) => (
                <CallSummaryReportList
                  key={e.id || index}
                  reportName={e.day_name}
                  reportDate={e.date}
                  callsAbandoned={e.OfCallsAbandoned}
                  reportCalls={e.total}
                  status={e.status}
                  averageTime={e.average_wait_time_seconds}
                  averageCallCount={e.call_count}
                  averageName={e.name}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ExpandedTab;
