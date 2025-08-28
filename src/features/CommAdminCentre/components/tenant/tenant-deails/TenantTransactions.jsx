import React, { useEffect, useState } from 'react';
import PaginationNew from '../PaginationNew';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import { TransactionGet } from '../../../../../common/api-collection/TenantAdmin/Tenant';
import Selectbox from '../../common/Selectbox';

function TenantTransactions({ id }) {
  const [duration, setDuration] = useState('Monthly');
  const [pendingInvoice, setPendingInvoice] = useState({ data: [], isLoading: true });
  const [previousInvoice, setPreviousInvoice] = useState({ data: [], isLoading: true });
  const [page, setPage] = useState(1);

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    const fetchData = async () => {
      setPendingInvoice({ data: [], isLoading: true });
      try {
        const response = { data: [], includedList: [], meta: {} };
        setPendingInvoice({ data: response?.data, isLoading: false });
      } catch (error) {
        // console.log('error', error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setPreviousInvoice({ data: [], isLoading: true });
      try {
        TransactionGet(parseInt(id, 10))?.then((response) => {
          setPreviousInvoice({ data: response?.data, isLoading: false });
        });
      } catch (error) {
        // console.log('error', error);
      }
    };
    fetchData();
  }, [page, id]);

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3 d-none">
        <div>
          <h4 className="fs-13px fw-500 m-0 ">Upcoming Payments</h4>
        </div>
      </div>
      <div className="responsive-table d-none">
        <table
          width="100%"
          className="border rounded"
          style={{ boxShadow: '0px 2px 4px 0px rgba(0, 0, 0, 0.12)' }}
        >
          <thead>
            <tr>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px fw-500">Description</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px fw-500">Amount Payable</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px fw-500">Payment Date</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px fw-500">Payment Status</p>
              </th>
            </tr>
          </thead>
          <tbody>
            {pendingInvoice?.data?.map((item, index) => (
              <tr key={index}>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.description}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.amountPayable}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.paymentDate}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.paymentStatus}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {pendingInvoice?.data?.length === 0 && <NoMatchingRecords title="No Data" />}
      </div>
      <div className="d-flex align-items-center justify-content-between mb-3 mt-4">
        <div>
          <h4 className="fs-13px fw-500 m-0 ">Transaction History</h4>
        </div>
        <div>
          <div style={{ width: '154px' }} className="d-none">
            <Selectbox
              options={[
                { id: 'Monthly', label: 'Monthly', value: 'Monthly' },
                { id: 'Quarterly', label: 'Quarterly', value: 'Quarterly' },
                { id: 'Yearly', label: 'Yearly', value: 'Yearly' },
              ]}
              selected={duration}
              onSelect={(value) => setDuration(value)}
            />
          </div>
        </div>
      </div>
      <div className="responsive-table">
        <table
          width="100%"
          className="border rounded"
          style={{ boxShadow: '0px 2px 4px 0px rgba(0, 0, 0, 0.12)' }}
        >
          <thead>
            <tr>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px">Reference No</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px">Payment Date</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px">Payment Mode</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px">Amount Paid</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px">Tax Amount</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px">Invoice No</p>
              </th>
              <th className="p-3 border-bottom">
                <p className="m-0 fs-13px">Payment Status</p>
              </th>
            </tr>
          </thead>
          <tbody>
            {previousInvoice?.data?.map((item, index) => (
              <tr key={index}>
                <td className="p-3 border-bottom">
                  <a
                    href="#/"
                    className="m-0 fs-13px color-blue-active"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {item.referenceNo || '_'}
                  </a>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.paymentDate || '_'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.paymentMode || '_'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.amountPaid || '_'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.taxAmount || '_'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <a
                    href="#/"
                    className="fs-13px color-blue-active"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {item.invoiceNo || '_'}
                  </a>
                </td>
                <td className="p-3 border-bottom">
                  {item.status === 'completed' && (
                    <span
                      className="d-inline-block rounded-2 px-2 py-1 fs-12px"
                      style={{ backgroundColor: '#DDEEE9', color: '#0FA779' }}
                    >
                      Completed
                    </span>
                  )}
                  {item.status === 'overdue' && (
                    <span
                      className="d-inline-block rounded-2 px-2 py-1 fs-12px"
                      style={{ backgroundColor: '#FFE3D3' }}
                    >
                      Overdue
                    </span>
                  )}
                  {item.status !== 'overdue' && item.status !== 'completed' && (
                    <span className="d-inline-block rounded-2 px-2 py-1 fs-12px">_</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {previousInvoice?.data?.length === 0 && <NoMatchingRecords title="No Data" />}
      </div>
      <div className="mt-3">
        {!previousInvoice?.isLoading && previousInvoice?.meta?.pagination?.total > 0 && (
          <PaginationNew
            handlePagination={handlePaginationFunction}
            currentPage={previousInvoice.meta?.pagination?.current_page}
            totalPages={previousInvoice.meta?.pagination?.total_pages}
            count={previousInvoice.meta?.pagination?.per_page}
          />
        )}
      </div>
    </div>
  );
}

export default TenantTransactions;
