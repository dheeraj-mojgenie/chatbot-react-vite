/* eslint-disable function-paren-newline */
/* eslint-disable indent */
/* eslint-disable max-len */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import Pagination from '../components/pagination/Pagination';
import AddPlanListPreview from '../components/AddPlanListPreview';

function PreviewSetValue({
  isShow,
  setShow,
  normalizedData,
  carrierType,
  carrierPlanDetails,
  selectedItemsForBulkSelection,
  handleBulkSelection,
  formik,
  filteredPreviewfetchData,
  handlePaginationFunction,
  isAllSelected,
  setIsAllSelected,
  onClose,
}) {
  const [updateColumn, setUpdateColumn] = useState();
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  function createUpdatedColumn(type) {
    const Columns = [
      { id: 'areacode', name: 'Area Code', checked: true, disabled: true },
      { id: 'buyrate', name: 'Buy Rate', checked: true, disabled: type === 'buy_rate' },
      {
        id: 'buystartnextpulse',
        name: 'Start/NextPulse(S)',
        checked: true,
        disabled: type === 'buy_rate',
      },
      { id: 'buyeffectiveon', name: 'Effective On', checked: true, disabled: type === 'buy_rate' },
      { id: 'sellrate', name: 'Sell Rate', checked: true, disabled: type === 'sell_rate' },
      {
        id: 'sellstartnextpulse',
        name: 'Start/NextPulse(S)',
        checked: true,
        disabled: type === 'sell_rate',
      },
      {
        id: 'selleffectiveon',
        name: 'Effective On',
        checked: true,
        disabled: type === 'sell_rate',
      },
      { id: 'country', name: 'Country', checked: true, disabled: true },
      { id: 'state', name: 'State', checked: true, disabled: true },
      { id: 'city', name: 'City', checked: true, disabled: true },
    ];
    return Columns;
  }

  useEffect(() => {
    if (filteredPreviewfetchData?.data?.length > 0) {
      setUpdateColumn(createUpdatedColumn(filteredPreviewfetchData?.data[0]?.attributes?.type));
    }
  }, [filteredPreviewfetchData]);

  useEffect(() => {
    if (searchTerm && filteredPreviewfetchData?.data) {
      const filtered = filteredPreviewfetchData.data.filter((item) =>
        (item?.attributes?.area_code?.toString() || '')
          .toLowerCase()
          .includes((searchTerm || '').toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(filteredPreviewfetchData?.data || []);
    }
  }, [searchTerm, filteredPreviewfetchData?.data]);

  return (
    <Modal width="1335px" id="previewModal" show={isShow}>
      <div className="d-flex justify-content-between">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item breadcrumb-item-vendor fw-medium">
              <Link to="/comm-telephony/vendor-carrier-plan/">Carrier Plan</Link>
            </li>
            <span className="mx-2">{'>'}</span>
            <li className="breadcrumb-item breadcrumb-item-vendor fw-medium">
              <Link to={`/comm-telephony/vendor-carrier-add-plan/${carrierPlanDetails?.data?.id}`}>
                {carrierType === 'incoming' ? 'Carrier Incoming' : 'Carrier Outgoing'}
              </Link>
            </li>
            <span className="mx-2">{'>'}</span>
            <li
              className="breadcrumb-item breadcrumb-item-vendor text-primary fw-medium active"
              aria-current="page"
            >
              {carrierPlanDetails?.data?.attributes?.name}
              <span className="text-secondary fw-normal">(Set Value Preview)</span>
            </li>
          </ol>
        </nav>

        <ModalClose onClose={onClose} />
      </div>
      <div className="modal-body">
        <div className="row">
          <div className="col-lg-12 col-sm-12">
            <div className="scroll-custom scroll-carrier">
              <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-2 mt-sm-4 mb-4 row">
                <div className="col-lg-4 col-sm-4 col-md-5 col-10 ps-3">
                  <SearchWithBorder
                    placeholderText="Search "
                    searchTerm={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                    }}
                    clearBtn={() => {
                      setSearchTerm('');
                    }}
                  />
                </div>
                {/* <div className="col-lg-4 col-sm-4 col-md-2 col-2 filter-col">
                  <div id="" className="roleSelection">
                    <a
                      href="#/"
                      className="filter-btn p-10px fw-medium rounded-3 border role-selection"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img className="" src="/assets/black-filter.svg" alt="" />
                    </a>

                    <ul className="dropdown-menu p-3">
                      <div className="d-flex flex-column">
                        <p className="mb-0">Type</p>
                        <select
                          className="form-select select w-auto form-select-custom role bg-transparent text-black"
                          aria-label="Default select example"
                        >
                          <option selected>All</option>
                          <option value="1">Organization admin</option>
                          <option value="2">Product admin</option>
                          <option value="3">Agent</option>
                          <option value="4">Supervisor</option>
                        </select>
                      </div>
                      <div className="d-flex flex-column mt-3 filter-title">
                        <p className="mb-0">Enabled/disabled</p>
                        <select
                          className="form-select select w-auto form-select-custom role bg-transparent text-black"
                          aria-label="Default select example"
                        >
                          <option selected>All</option>
                          <option value="1">Active</option>
                          <option value="2">Inactive</option>
                        </select>

                        <div className="setting-buttons d-flex align-items-end mt-4">
                          <button
                            id=""
                            type="button"
                            className="applyBtn btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                          >
                            Apply
                          </button>
                          <a
                            href="#/"
                            type="button"
                            id=""
                            className="roleCancel d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                          >
                            Clear
                          </a>
                        </div>
                      </div>
                    </ul>
                  </div>
                  <div id="" className="selectedRole d-none">
                    <a
                      href="#/"
                      className="p-2 rounded text-blue-active border border-blue-active position-relative"
                    >
                      <span className="position-absolute top-0 start-100 translate-middle p-5px bg-blue-active border border-light rounded-circle">
                        <span className="visually-hidden">New alerts</span>
                      </span>

                      <img id="" className="clearFilter" src="/assets/close-blue.svg" alt="" />
                    </a>
                  </div>
                </div> */}
                <div className="col-lg-4 col-sm-4 col-md-5 col-12 mt-4 mt-sm-0 d-flex gap-2 gap-sm-3 justify-content-end justify-content-lg-end align-items-center" />
                <div />
              </div>

              <div className="table-responsive">
                <table className="table table-width-mobile">
                  <thead>
                    <tr>
                      {updateColumn?.map(
                        (column) =>
                          column.checked &&
                          column?.disabled && (
                            <th scope="col" key={column.id}>
                              {(() => {
                                if (column.id === 'areaCode') {
                                  return (
                                    <div className="check-box">
                                      <input
                                        type="checkbox"
                                        id={column.id}
                                        checked={isAllSelected}
                                        onChange={() => {}}
                                      />
                                      <label
                                        className="text-primary mb-0"
                                        htmlFor={column.id}
                                        onClick={() => setIsAllSelected(!isAllSelected)}
                                      >
                                        {column.name}
                                      </label>
                                    </div>
                                  );
                                }
                                return column.name;
                              })()}
                            </th>
                          )
                      )}
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData?.length > 0 &&
                      filteredData?.map((plan) => (
                        <AddPlanListPreview
                          key={plan?.id}
                          formik={formik}
                          plan={plan}
                          normalizedData={normalizedData}
                          updateColumn={updateColumn}
                          handleBulkSelection={handleBulkSelection}
                          selectedItemsForBulkSelection={selectedItemsForBulkSelection}
                          isCheckBox={false}
                          isMenu={false}
                        />
                      ))}
                  </tbody>
                </table>
                {filteredData?.isLoading && (
                  <div
                    style={{
                      width: '100%',
                      height: 'max-content',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <SpinningLoader />
                  </div>
                )}
                {filteredData?.length === 0 && <NoMatchingRecords title="NO RECORDS FOUND" />}
              </div>

              {filteredPreviewfetchData?.meta?.pagination != null && (
                <Pagination
                  handlePagination={handlePaginationFunction}
                  count={filteredPreviewfetchData?.meta?.pagination?.count}
                  currentPage={filteredPreviewfetchData?.meta?.pagination?.current_page}
                  perPage={filteredPreviewfetchData?.meta?.pagination?.per_page}
                  totalPages={filteredPreviewfetchData?.meta?.pagination?.total_pages}
                />
              )}

              <div className="d-flex justify-content-end mt-4">
                <a
                  href="#/"
                  id="setRoleCanwas"
                  className="newCarrier btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({ isVisible: true, type: 'save-setvalue-modal' });
                  }}
                >
                  Save
                </a>

                <button
                  type="button"
                  className="newCarrier d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default PreviewSetValue;
