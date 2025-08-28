import React, { useEffect, useState } from 'react';
import moment from 'moment';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import { TransactionGet } from '../../../../../common/api-collection/TenantAdmin/Tenant';

function ActivityLog({ id }) {
  const [activityLogData, setActivityLogData] = useState({ data: [], isLoading: false });
  useEffect(() => {
    const fetchData = async () => {
      setActivityLogData({ data: [], isLoading: true });
      try {
        TransactionGet(parseInt(id, 10))?.then((response) => {
          setActivityLogData({ data: response?.data, isLoading: false });
        });
      } catch (error) {
        // console.log('error', error);
      }
    };
    fetchData();
  }, [id]);

  return (
    <div>
      <h4 className="fs-13px fw-500 mb-3">Activity Log</h4>
      <div className="p-4 rounded-2" style={{ border: '1px solid #A4B6D1' }}>
        <div>
          {activityLogData?.data?.length > 0 &&
            activityLogData?.data?.map((item, index) => (
              <div className="d-flex align-items-top gap-4 mb-3" key={index}>
                <div className="position-relative">
                  <span
                    className="d-inline-block rounded-circle position-relative"
                    style={{ width: '8px', height: '8px', backgroundColor: '#555555', zIndex: '9' }}
                  />
                  <div
                    className={`position-absolute ${
                      index === activityLogData.length - 1 && 'd-none'
                    }`}
                    style={{
                      width: '1px',
                      height: 'calc(100% + 11px)',
                      backgroundColor: '#D9DBE0',
                      top: '8px',
                      left: '3px',
                    }}
                  />
                </div>
                <div>
                  <span
                    className="fs-12px rounded-2 d-inline-block px-2 py-1"
                    style={{ backgroundColor: '#DCF2F9' }}
                  >
                    {moment(item?.attributes?.updated_at).format('DD/MM/YYYY, hh:mm A')}
                  </span>
                  <h4 className="fs-13px fw-500 mt-3 mb-2">{item?.attributes?.billing_address}</h4>
                  <p className="fs-13px m-0">
                    Performed By : <span className="fw-500">{item?.attributes?.billing_phone}</span>
                  </p>
                </div>
              </div>
            ))}
        </div>
        {activityLogData?.data?.length === 0 && <NoMatchingRecords title="No Data" />}
      </div>
    </div>
  );
}

export default ActivityLog;
