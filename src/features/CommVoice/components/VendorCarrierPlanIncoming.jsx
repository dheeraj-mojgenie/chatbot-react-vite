import React from 'react';
import moment from 'moment';
import CarrierPlanList from './CarrierPlanList';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import Pagination from './pagination/Pagination';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function VendorCarrierPlanIncoming({
  isActiveTab,
  paginatedCarrierIncomingData,
  handlePaginationFunctionIncoming,
  setShow,
  normalizedCarrierIncomingData,
  handleBulkExport,
}) {
  return (
    <div className={`tab-pane fade ${isActiveTab && 'active show'}`}>
      {paginatedCarrierIncomingData?.data?.length > 0 &&
        paginatedCarrierIncomingData?.data?.map((plan, index) => (
          <CarrierPlanList
            key={index}
            carrierPlan={plan?.attributes?.name}
            planGroup={
              normalizedCarrierIncomingData?.carrierGroup?.[plan?.attributes?.carrier_group_id]
                ?.attributes?.name
            }
            planDate={
              plan?.attributes?.updated_at &&
              moment(plan?.attributes?.updated_at)?.format('DD/MM/YYYY ')
            }
            setShow={setShow}
            isEnabled={plan?.attributes?.is_enabled}
            carrierGroupId={plan?.attributes?.carrier_group_id}
            id={plan?.id}
            handleBulkExport={handleBulkExport}
          />
        ))}
      {paginatedCarrierIncomingData?.data?.length === 0 && <NoMatchingRecords />}
      {paginatedCarrierIncomingData?.isLoading && (
        <div
          style={{
            width: '100%',
            height: 'max-content',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: '10px',
            paddingBottom: '20px',
          }}
        >
          <SpinningLoader />
        </div>
      )}
      {paginatedCarrierIncomingData?.meta?.pagination?.total > 0 && (
        <Pagination
          handlePagination={handlePaginationFunctionIncoming}
          count={paginatedCarrierIncomingData?.meta?.pagination?.count}
          currentPage={paginatedCarrierIncomingData?.meta?.pagination?.current_page}
          perPage={paginatedCarrierIncomingData?.meta?.pagination?.per_page}
          totalPages={paginatedCarrierIncomingData?.meta?.pagination?.total_pages}
        />
      )}
    </div>
  );
}

export default VendorCarrierPlanIncoming;
