import React from 'react';

function CallSummaryReportList({
  reportName,
  averageName,
  reportDate,
  averageTime,
  reportCalls,
  status,
  mintsFive,
  moreFiveMin,
  averageCallCount,
  callsAbandoned,
}) {
  function getCallMetricColor(metric) {
    const colorMap = {
      'Answered Calls': 'powder-green',
      'Bounced Calls': 'powder-blue',
      'Missed Calls': 'fire-red',
      Average: 'royal-purple',
      Duration: 'light-dark',
      Outgoing: 'blue',
      'Not Attented': 'light-dark',
      'Call Abandoned': 'fire-red',
      'Average wait time': 'saffron-mango',
      'Individual Calls Times': 'saffron-mango',
      ongoing: 'powder-green',
      Incoming: 'royal-purple',
      'Call Answer': 'royal-purple',
    };
    return colorMap[metric] || 'dark';
  }

  const statusColor = getCallMetricColor(status);

  return (
    <tr className="vendor-table">
      {reportName !== undefined && <td>{reportName}</td>}
      {averageName !== undefined && <td>{averageName}</td>}
      {reportDate !== undefined && callsAbandoned === undefined && <td>{reportDate}</td>}
      {callsAbandoned !== undefined && <td>{callsAbandoned}</td>}
      {averageTime !== undefined && <td>{averageTime}</td>}
      {reportCalls !== undefined && <td>{reportCalls}</td>}
      {averageCallCount !== undefined && <td>{averageCallCount}</td>}
      {status && (
        <td>
          <p className="mb-0 d-flex gap-2 align-items-center">
            <span className={`h-1 w-1 rounded bg-${statusColor}`} /> {status}
          </p>
        </td>
      )}
      {mintsFive && <td>{mintsFive}</td>}
      {moreFiveMin && <td>{moreFiveMin}</td>}
    </tr>
  );
}

export default CallSummaryReportList;
