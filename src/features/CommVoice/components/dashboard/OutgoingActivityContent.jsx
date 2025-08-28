import React, { useEffect, useState } from 'react';
import ActivitySummaryItem from './ActivitySummaryItem';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function OutgoingActivityContent({ refresh }) {
  const [outgoingData, setOutgoingData] = useState([]);

  useEffect(() => {
    setOutgoingData(outgoingData);
  }, [refresh]);

  return (
    <div className="row">
      {outgoingData?.map((item, index) => (
        <div key={index} className="col-lg-6 col-sm-4 mt-3">
          <ActivitySummaryItem
            title={item.title}
            status={item.status}
            loss={item.loss}
            percentage={item.percentage}
            days={item.days}
          />
        </div>
      ))}
      {outgoingData?.length === 0 && <NoMatchingRecords title="NO DATA" />}
    </div>
  );
}

export default OutgoingActivityContent;
