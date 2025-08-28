import React, { useEffect, useState } from 'react';
import ActivitySummaryItem from './ActivitySummaryItem';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function IncommingActivityContent({ refresh }) {
  const [incomingData, setIncomingData] = useState([]);

  useEffect(() => {
    setIncomingData(incomingData);
  }, [refresh]);

  return (
    <div className="row">
      {incomingData?.map((item, index) => (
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
      {incomingData?.length === 0 && <NoMatchingRecords title="NO DATA" />}
    </div>
  );
}

export default IncommingActivityContent;
