import React, { useEffect, useState } from 'react';
import TenentSubscriptionItem from './TenentSubscriptionItem';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';

function TenantSubscriptionDetails({ id }) {
  const [data, setData] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = { data: [], includedList: [], meta: {} };
        setData(response?.data);
      } catch (error) {
        // console.log('error', error);
      }
    };
    fetchData();
  }, [id]);
  return (
    <div>
      <div className="row">
        {data?.length > 0 &&
          data?.map((item, index) => (
            <div className="col-lg-4 mb-4">
              <TenentSubscriptionItem
                key={index}
                id={id}
                name={item.name}
                status={item.status}
                price={item.price}
                billingDate={item.billingDate}
                renewalDate={item.renewalDate}
                lastPayment={item.lastPayment}
                product={item.product}
                image={item.image}
              />
            </div>
          ))}
        {data?.length === 0 && <NoMatchingRecords title="No Data" />}
      </div>
    </div>
  );
}

export default TenantSubscriptionDetails;
