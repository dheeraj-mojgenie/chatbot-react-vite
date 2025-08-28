import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Selectbox from './Selectbox';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import UpgradeDowngradeTable from './UpgradeDowngradeTable';
import Pagination from '../../../common/components/pagination/Pagination';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';

function PlanupdationLogTab() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [paginatedData, setPaginatedData] = useState({
    data: [],
    isLoading: false,
  });

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    const fetchData = async () => {
      // setPaginatedData({ data: [], isLoading: true });
      const PlanupdationLog = { data: [] };
      try {
        PlanupdationLog()?.then((response) => {
          setPaginatedData({ data: response?.data, isLoading: false });
        });
      } catch (error) {
        // console.log('error', error);
      }
    };
    fetchData();
  }, [page]);

  return (
    <div className="col-lg-9 ps-md-1 subscription-right">
      <div
        className="bg-white shadow-1 rounded scroll-custom p-lg-4 px-3 py-3"
        style={{ height: 'calc(100vh - 146px)' }}
      >
        <h4 className="fs-15px fw-500 d-none d-lg-block">Plan Updation Log</h4>
        <h4
          className="fs-15px fw-500 mb-3 d-flex align-items-center gap-2 d-block d-lg-none cursor-pointer"
          onClick={() => {
            navigate('/comm-telephony/plans-billing/subscription');
          }}
        >
          <img
            src="/assets/mobile-back.svg"
            alt=""
            className="subscription__back__btn d-block d-lg-none"
          />
          <span>Plan Updation Log</span>
        </h4>
        <div className="d-flex flex-lg-row flex-column-reverse align-items-lg-center justify-content-lg-between gap-3 mt-3">
          <div className="d-flex flex-lg-row flex-column align-items-lg-center gap-3">
            <div className="upgrade__downgrade__selectbox product__upgrade__downgrade__selectbox">
              <Selectbox
                options={[
                  { id: 0, label: 'Default', value: '' },
                  { id: 1, label: 'All Products', value: 'all-products' },
                  { id: 2, label: 'Comm Voice', value: 'comm-voice' },
                  { id: 3, label: 'Comm Desk', value: 'comm-desk' },
                ]}
              />
            </div>
            <div className="upgrade__downgrade__selectbox">
              <Selectbox
                options={[
                  { id: 0, label: 'Default', value: '' },
                  { id: 1, label: 'All Status', value: 'all-status' },
                  { id: 2, label: 'Live', value: 'live' },
                  { id: 3, label: 'Processed', value: 'processed' },
                ]}
              />
            </div>
            <div className="upgrade__downgrade__selectbox">
              <Selectbox
                options={[
                  { id: 0, label: 'Default', value: '' },
                  { id: 1, label: 'Last Month', value: 'last-month' },
                  { id: 2, label: 'Last 6 Months', value: 'last-6month' },
                  { id: 3, label: 'Last 1 Year', value: 'last-1year' },
                ]}
              />
            </div>
          </div>
          <div>
            <div>
              <SearchWithBorder placeholderText="Search" onChange={() => {}} clearBtn={() => {}} />
            </div>
          </div>
        </div>
        <div className="mt-3 table-responsive">
          <table style={{ minWidth: '1076px' }}>
            <thead>
              <tr>
                <td className="p-3 ps-2 fw-500" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  Customer ID
                </td>
                <td className="p-3 fw-500" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  Product
                </td>
                <td className="p-3 fw-500" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  Action
                </td>
                <td className="p-3 fw-500" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  Previous Plan
                </td>
                <td className="p-3 fw-500" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  New Plan
                </td>
                <td className="p-3 fw-500" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  Processed On
                </td>
                <td className="p-3 pe-2 fw-500" style={{ borderBottom: '1px solid #C3CEE9' }}>
                  Status
                </td>
              </tr>
            </thead>
            <tbody>
              {paginatedData.data?.length > 0 &&
                paginatedData?.data?.map((item, index) => (
                  <UpgradeDowngradeTable
                    key={index}
                    Id={item.Id}
                    product={item.product}
                    action={item.action}
                    previousPlan={item.previousPlan}
                    newPlan={item.newPlan}
                    date={item.date}
                    status={item.status}
                  />
                ))}
              {paginatedData?.isLoading && (
                <div
                  style={{
                    width: '100%',
                    height: 'max-content',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: '5rem',
                  }}
                >
                  <SpinningLoader />
                </div>
              )}
            </tbody>
          </table>
          {!paginatedData?.isLoading && paginatedData.data?.length === 0 && (
            <NoMatchingRecords title="No Data" />
          )}
        </div>
      </div>

      <div className="mt-2">
        {!paginatedData?.isLoading && paginatedData?.meta?.pagination?.total > 0 && (
          <Pagination
            handlePagination={handlePaginationFunction}
            currentPage={paginatedData.meta?.pagination?.current_page}
            totalPages={paginatedData.meta?.pagination?.total_pages}
            count={paginatedData.meta?.pagination?.per_page}
          />
        )}
      </div>
    </div>
  );
}

export default PlanupdationLogTab;
