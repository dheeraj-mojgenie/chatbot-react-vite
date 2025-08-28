/* eslint-disable react/destructuring-assignment */
import React, { useEffect, useState } from 'react';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import { VirtualNumberGet } from '../../../../../common/api-collection/TenantAdmin/Tenant';

function TenantVirtualNumber({ id }) {
  const [virtualNumberData, setVirtualNumberData] = useState({ data: [], isLoading: false });

  useEffect(() => {
    const fetchData = async () => {
      setVirtualNumberData({ data: [], isLoading: true });
      try {
        VirtualNumberGet(parseInt(id, 10))?.then((response) => {
          setVirtualNumberData({ data: response?.data, isLoading: false });
        });
      } catch (error) {
        // console.log('error', error);
      }
    };
    fetchData();
  }, [id]);

  return (
    <div>
      <h4 className="fs-13px fw-500 mb-3">Virtual Numbers</h4>
      <div className="rounded p-2" style={{ backgroundColor: '#E6F4FF' }}>
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <div>
              <p
                className="m-0 fw-500 fs-13px px-2 py-1 rounded-2"
                style={{ backgroundColor: '#9DDDFF' }}
              >
                _ <span className="fw-normal">of</span> _
              </p>
            </div>
            <div>
              <h4 className="m-0 fs-13px fw-normal">Numbers Used</h4>
            </div>
          </div>
          <div className="d-flex align-items-center gap-4">
            <div>
              <p className="fs-13px m-0">
                Virtual Numbers: <span className="fw-500">_</span>
              </p>
            </div>
            <div>
              <p className="fs-13px m-0 me-2">
                Toll-Free: <span className="fw-500">_</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <div className="responsive-table">
          <table
            width="100%"
            className="border rounded"
            style={{ boxShadow: '0px 2px 4px 0px rgba(0, 0, 0, 0.12)' }}
          >
            {virtualNumberData?.data?.map((item) => (
              <tr>
                <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <div className="d-flex align-items-center gap-3">
                    <img src={item.image} alt="" />
                    <p className="fs-13px m-0">{item.number}</p>
                  </div>
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <p className="fs-13px m-0">{item.type}</p>
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <p className="fs-13px m-0">{item.place}</p>
                </td>
                <td className="p-3" style={{ borderBottom: '1px solid #C8D7EC' }}>
                  <div className="text-lg-end">
                    {item.status === 'active' && (
                      <span
                        className="d-inline-block rounded-2 px-2 py-1 fs-12px"
                        style={{ backgroundColor: '#0fa77933', color: '#006c38' }}
                      >
                        Active
                      </span>
                    )}
                    {item.status === 'inactive' && (
                      <span
                        className="d-inline-block rounded-2 px-2 py-1 fs-12px"
                        style={{ backgroundColor: '#dfe5f5', color: '#333' }}
                      >
                        Inactive
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </table>
          {virtualNumberData?.data?.length === 0 && <NoMatchingRecords title="No Data" />}
        </div>
      </div>
    </div>
  );
}

export default TenantVirtualNumber;
