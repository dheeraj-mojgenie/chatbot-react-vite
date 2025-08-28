/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable indent */
import React, { useState, useEffect } from 'react';
import moment from 'moment';
import { Link } from 'react-router-dom';
import ModalClose from '../../../common/components/modals/ModalClose';
import Modal from '../../../common/components/modals/Modal';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import VendorDidPreviewList from './VendorDidPreviewList';
import Pagination from './pagination/Pagination';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function PreviewSetValue({
  show,
  onClose,
  setShow,
  formik,
  planName,
  paginatedDataForPreview,
  normalizedData,
  handlePaginationFunctionPreview,
  planId,
  params,
}) {
  const [key, setKey] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  useEffect(() => {
    if (key && paginatedDataForPreview?.data) {
      const filtered = paginatedDataForPreview.data.filter((item) =>
        item?.attributes?.number?.toString().toLowerCase().includes(key.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(paginatedDataForPreview?.data || []);
    }
  }, [key, paginatedDataForPreview?.data]);

  return (
    <Modal width="1335px" id="previewModal" show={show}>
      <div className="d-flex justify-content-between">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item breadcrumb-item-vendor fw-medium">
              <Link to="/comm-telephony/vendor-management#vendor-did-plan">DID/TF Plan</Link>
            </li>
            <span className="mx-2">{'>'}</span>
            <li className="breadcrumb-item breadcrumb-item-vendor fw-medium">
              <Link to={`/comm-telephony/vendor-did/${planId}/${params.type}`}>
                {params?.type === 'did' ? 'DID Plan' : 'TF Plan'}
              </Link>
            </li>
            <span className="mx-2">{'>'}</span>
            <li
              className="breadcrumb-item breadcrumb-item-vendor fw-medium text-primary active"
              aria-current="page"
            >
              {planName} <span className="text-secondary">(Set Value Preview)</span>
            </li>
          </ol>
        </nav>
        <ModalClose
          onClose={() => {
            handleClose();
          }}
        />
      </div>

      <div className="d-flex align-items-center mt-2 mt-lg-2 mt-sm-4 mb-4 row">
        <div className="col-lg-4 col-sm-4 col-md-5 col-10">
          <SearchWithBorder
            placeholderText="Search "
            onChange={(e) => {
              setKey(e.target.value);
            }}
            clearBtn={() => {
              setKey('');
            }}
            searchTerm={key}
          />
        </div>
        <div className="col-lg-4 col-sm-4 col-md-2 col-2 filter-col">
          {/* <Filter>
              <div className="mb-3">
                <Selectbox
                  client:load
                  label="Template"
                  options={['All', 'Organization admin', 'Product admin', 'Agent', 'Supervisor']}
                />
              </div>
              <div className="mb-3">
                <Selectbox client:load label="Tags" options={['All', 'Active', 'Inactive']} />
              </div>
            </Filter> */}
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-width-mobile">
          <thead>
            <tr>
              <th scope="col">Number</th>
              <th scope="col">MRC</th>
              <th scope="col">Channels</th>
              <th scope="col">Country</th>
              <th scope="col">State</th>
              <th scope="col">City</th>
              <th scope="col">Status</th>
              <th scope="col">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredData?.length > 0 &&
              filteredData?.map((plan) => (
                <VendorDidPreviewList
                  key={plan.id}
                  number={plan?.attributes?.number}
                  status={plan?.attributes?.status}
                  carrierDate={moment(plan?.attributes?.created_at)?.format('DD-MM-YYYY')}
                  mrc={parseFloat(plan?.attributes?.monthly_recurring_cost, 10)?.toFixed(2)}
                  channel={plan?.attributes?.channels}
                  region={normalizedData?.country[plan?.attributes?.country_id]?.attributes?.name}
                  state={normalizedData?.state[plan?.attributes?.state_id]?.attributes?.name}
                  city={normalizedData?.city[plan?.attributes?.city_id]?.attributes?.name}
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
        {filteredData?.length === 0 && <NoMatchingRecords />}
      </div>

      {paginatedDataForPreview?.meta?.pagination != null &&
        paginatedDataForPreview?.data?.length > 0 && (
          <Pagination
            handlePagination={handlePaginationFunctionPreview}
            count={paginatedDataForPreview?.meta?.pagination?.count}
            currentPage={paginatedDataForPreview?.meta?.pagination?.current_page}
            perPage={paginatedDataForPreview?.meta?.pagination?.per_page}
            totalPages={paginatedDataForPreview?.meta?.pagination?.total_pages}
          />
        )}

      <div className="d-flex gap-3 justify-content-end align-items-center mt-4">
        <a
          href="#/"
          className="newCarrier btn bg-black fw-medium fs-14px text-white px-3 py-12px"
          onClick={(e) => {
            e.preventDefault();
            formik.handleSubmit();
            setShow({ isVisible: true, type: 'set-value-confirm' });
          }}
        >
          Save
        </a>
        <button
          type="button"
          className="newCarrier d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
          onClick={() => {
            handleClose();
          }}
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
}

export default PreviewSetValue;
