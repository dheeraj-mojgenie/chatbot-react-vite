import React from 'react';
import ReportHeader from '../ReportHeader';
import CallSummaryReportList from '../CallSummaryReportList';

function Tab({
  title = '',
  type = '',
  cols = [],
  activeType = '',
  listData = [],
  onChartExpanded,
}) {
  const handleMaximizeChart = (e) => {
    const filteredData = listData.map((call) => ({
      ...call,
      statusColor: 'powder-green',
    }));

    onChartExpanded({
      ...e,
      cols,
      title,
      filteredData,
      chartType: type,
    });
  };

  return (
    <div className="analytics-two-col col-lg-6">
      <div className="analytics-expand-division h-100">
        <div
          className={`bg-white rounded shadow-1 rounded p-3 analytics-graph livecall__status__chart__outer ${activeType}`}
        >
          <ReportHeader
            type={type}
            title={title}
            chartType="tab"
            onChartExpanded={handleMaximizeChart}
          />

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
    </div>
  );
}

export default Tab;
