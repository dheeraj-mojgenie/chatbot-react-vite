import React from 'react';
import UnderLyingDatatable from './UnderLyingDatatable';
import Pagination from '../../Common/Pagination';

function UnderLyingDataModal() {
  return (
    <div
      className="modal fade publish__popup"
      id="UnderLyingDataModal"
      tabIndex="-1"
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog shadow" style={{ maxWidth: '700px ' }}>
        <div className="modal-content border-0">
          <div className="modal-body p-4">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h4 className="fs-16px fw-500 text-primary m-0">
                Underlying Data - Incoming Calls by Status
              </h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="table-responsive vendor-plans-table mt-2 mb-2">
              <table className="table table-width-mobile mb-0">
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Total Incoming Calls</th>
                    <th scope="col">Answered Calls</th>
                    <th scope="col">Bounced Calls</th>
                    <th scope="col">Call Attending Rate</th>
                  </tr>
                </thead>
                <UnderLyingDatatable
                  reportDate="12-12-2023"
                  totalCalls="5000"
                  answeredCalls="2500"
                  bouncedCalls="2500"
                  callRate="17%"
                />

                <UnderLyingDatatable
                  reportDate="12-12-2023"
                  totalCalls="5000"
                  answeredCalls="2500"
                  bouncedCalls="2500"
                  callRate="17%"
                />
                <UnderLyingDatatable
                  reportDate="12-12-2023"
                  totalCalls="5000"
                  answeredCalls="2500"
                  bouncedCalls="2500"
                  callRate="17%"
                />
                <UnderLyingDatatable
                  reportDate="12-12-2023"
                  totalCalls="5000"
                  answeredCalls="2500"
                  bouncedCalls="2500"
                  callRate="17%"
                />
                <UnderLyingDatatable
                  reportDate="12-12-2023"
                  totalCalls="5000"
                  answeredCalls="2500"
                  bouncedCalls="2500"
                  callRate="17%"
                />
              </table>
            </div>
            <Pagination />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UnderLyingDataModal;
