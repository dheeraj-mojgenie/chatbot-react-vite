import React from 'react';
import moment from 'moment';
import CarrierPlanListOutgoing from './CarrierPlanListOutgoing';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import Pagination from './pagination/Pagination';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function VendorCarrierPlanOutgoing({
  isActiveTab,
  paginatedCarrierOutgoingData,
  handlePaginationFunctionOutgoing,
  setShow,
  normalizedCarrierOutgoingData,
  handleBulkExport,
}) {
  return (
    <div className={`tab-pane fade ${isActiveTab && 'active show'}`}>
      {paginatedCarrierOutgoingData?.data?.length > 0 &&
        paginatedCarrierOutgoingData?.data?.map((plan, index) => (
          <CarrierPlanListOutgoing
            key={index}
            carrierPlan={plan?.attributes?.name}
            planGroup={
              normalizedCarrierOutgoingData?.carrierGroup?.[plan?.attributes?.carrier_group_id]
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
      {paginatedCarrierOutgoingData?.data?.length === 0 && <NoMatchingRecords />}
      {paginatedCarrierOutgoingData?.isLoading && (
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
      {paginatedCarrierOutgoingData?.meta?.pagination?.total > 0 && (
        <Pagination
          handlePagination={handlePaginationFunctionOutgoing}
          count={paginatedCarrierOutgoingData?.meta?.pagination?.count}
          currentPage={paginatedCarrierOutgoingData?.meta?.pagination?.current_page}
          perPage={paginatedCarrierOutgoingData?.meta?.pagination?.per_page}
          totalPages={paginatedCarrierOutgoingData?.meta?.pagination?.total_pages}
        />
      )}
    </div>
  );
}

export default VendorCarrierPlanOutgoing;
