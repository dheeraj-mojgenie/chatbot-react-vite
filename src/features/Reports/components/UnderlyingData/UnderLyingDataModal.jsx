import React, { useEffect, useState } from 'react';
import UnderLyingDatatable from '../UnderLyingDatatable';
import Pagination from '../../../CommVoice/components/pagination/Pagination';
import UnderLyingAverageDatatable from '../UnderLyingAverageDatatable';

function UnderLyingDataModal({
  isVisible = false,
  id = '',
  data = [],
  setPage,
  onClose,
  label = '',
  page,
  tableType = 'normal',
}) {
  const [underlyingData, setUnderlyingData] = useState([]);
  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const getUnderlyingDataById = () => {
    if (!id || !data?.length) return [];
    const item = data.find((entry) => entry.id === id);
    return item ? item.underlyingData || [] : [];
  };

  useEffect(() => {
    if (id) {
      const fetchedData = getUnderlyingDataById();
      setUnderlyingData(fetchedData);
    }
  }, [id, page, data]);

  useEffect(() => {
    if (id) {
      setPage(1);
    }
  }, [id]);

  const getCallAttendingRate = (answeredCalls, totalCalls) => {
    if (totalCalls === 0) return '0.00';
    const attendingRate = (answeredCalls / totalCalls) * 100;
    return attendingRate.toFixed(2);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <>
      <div
        className="modal fade publish__popup show"
        id="UnderLyingDataModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
        style={{ display: 'block' }}
      >
        <div className="modal-dialog shadow" style={{ maxWidth: '700px' }}>
          <div className="modal-content border-0">
            <div className="modal-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h4 className="fs-16px fw-500 text-primary m-0">Underlying Data - {label}</h4>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={onClose}
                />
              </div>
              <div className="table-responsive vendor-plans-table mt-2 mb-2">
                <table className="table table-width-mobile mb-0">
                  <thead>
                    {tableType === 'normal' && (
                      <tr>
                        <th scope="col">Date</th>
                        <th scope="col">Total Incoming Calls</th>
                        <th scope="col">Answered Calls</th>
                        <th scope="col">Bounced Calls</th>
                        <th scope="col">Call Attending Rate</th>
                      </tr>
                    )}

                    {tableType === 'avg' && (
                      <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Call Count</th>
                        <th scope="col">Average WaitTime</th>
                      </tr>
                    )}
                  </thead>
                  <tbody>
                    {tableType === 'normal' &&
                      underlyingData?.length > 0 &&
                      underlyingData?.map((e, index) => (
                        <UnderLyingDatatable
                          updateKey={e?.id || index}
                          reportDate={e?.date}
                          totalCalls={e?.total}
                          answeredCalls={e?.answered_calls}
                          bouncedCalls={e?.missed_calls}
                          connectedCalls={e?.connected_calls}
                          failedCalls={e?.failed_calls}
                          callRate={`${getCallAttendingRate(e?.answered_calls, e?.total)}%`}
                        />
                      ))}

                    {tableType === 'avg' &&
                      underlyingData?.length > 0 &&
                      underlyingData?.map((e, index) => (
                        <UnderLyingAverageDatatable
                          key={e?.id || index}
                          name={e?.name}
                          callCount={e?.call_count}
                          averageWaitTime={e?.average_wait_time_seconds}
                        />
                      ))}

                    {underlyingData?.length === 0 && (
                      <tr>
                        <td colSpan="5" className="text-center">
                          No data available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {underlyingData?.pagination?.last_page > 1 && (
                <Pagination
                  count={underlyingData.pagination.per_page}
                  totalPages={underlyingData.pagination.last_page}
                  currentPage={underlyingData.pagination.current_page}
                  handlePagination={handlePaginationFunction}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" style={{ zIndex: 999 }} />
    </>
  );
}

export default UnderLyingDataModal;
