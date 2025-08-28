import React from 'react';

import SubscriptionContentTableItems from './SubscriptionContentTableItems';
import Pagination from '../../CommVoice/components/pagination/Pagination';
import useStore from '../store/store';

const data = [
  {
    path: '',
    id: 'Pl_Pays68tu131',
    name: 'Essential',
    price: '₹2000',
    subscribers: 'View',
    status: false,
  },
  {
    id: 'Pl_Pays68tu142',
    name: 'Growth',
    price: '₹3800',
    subscribers: 'View',
    status: true,
  },
  {
    id: 'Pl_Pays68tu152',
    name: 'Business',
    price: '₹5400',
    subscribers: 'View',
    status: true,
  },
  {
    id: 'Pl_Pays68tu198',
    name: 'Professional',
    price: '₹7200',
    subscribers: 'View',
    status: true,
  },
  {
    id: 'Pl_Pays68tu123',
    name: 'Premium Plus',
    price: '₹9000',
    subscribers: 'View',
    status: false,
  },
  {
    id: 'Pl_Pays68tu160',
    name: 'Enterprise',
    price: 'Custom Price',
    subscribers: 'View',
    status: false,
  },
];
function SubscriptionContentOne() {
  const { setShow } = useStore();

  return (
    <div className="">
      <div className="table-responsive">
        <table width="100%" className="subscription__tontent__table">
          <thead>
            <tr>
              <th className="fs-13px fw-500 p-3 ps-2 pb-2">Plan Id</th>
              <th className="fs-13px fw-500 p-3 pb-2">Plan Name</th>
              <th className="fs-13px fw-500 p-3 pb-2">Monthly Price</th>
              <th className="fs-13px fw-500 p-3 pb-2">Subscribers</th>
              <th className="fs-13px fw-500 p-3 pb-2">Status</th>
              <th className="fs-13px fw-500 p-3 pb-2">Activate</th>
              <th className="fs-13px fw-500 p-3 pb-2 pe-2" />
            </tr>
          </thead>
          <tbody>
            {data.map((e, index) => (
              <SubscriptionContentTableItems
                key={index}
                path={e.path}
                id={e.id}
                name={e.name}
                price={e.price}
                subscribers={e.subscribers}
                status={e.status}
                setShow={setShow}
              />
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2">
        <Pagination />
      </div>
    </div>
  );
}

export default SubscriptionContentOne;
