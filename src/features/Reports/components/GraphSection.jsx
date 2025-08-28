/* eslint-disable max-len */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable function-paren-newline */
import React, { useState } from 'react';
import UnderLyingDataModal from './UnderlyingData/UnderLyingDataModal';
import Chart from './Charts/Chart';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function GraphSection({
  graphsList = [],
  isLoading = false,
  page,
  setPage,
  isFilterApplied,
  setGraphsList,
  onChartExpanded,
  printContentRef,
  filterKey,
}) {
  const [showUnderLyingDataModal, setShowUnderLyingDataModal] = useState({
    type: '',
    isVisible: false,
  });
  const handleUpdateChartType = (e) => {
    setGraphsList((prevItems) =>
      prevItems.map((item) => {
        if (item.id === e.id) {
          return {
            ...item,
            chartType: e.type,
          };
        }
        return item;
      })
    );
  };

  return (
    <>
      <div
        key={filterKey}
        id="analytic-graph-section"
        ref={printContentRef}
        className={isFilterApplied.state ? 'col-lg-8' : 'col-lg-12'}
        style={{ height: '84vh' }}
      >
        <div className="row p-3">
          {isLoading && (
            <div
              style={{
                width: '100%',
                height: 'max-content',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: '30px',
              }}
            >
              <SpinningLoader />
            </div>
          )}
          {!isLoading &&
            graphsList?.map((e, index) => (
              <Chart
                key={e.id || index}
                id={e.id}
                title={e.title}
                type={e.type}
                chartType={e.chartType}
                options={e.options}
                series={e.series}
                setShow={setShowUnderLyingDataModal}
                cardType={e.cardType}
                onChartExpanded={(prevData) => {
                  onChartExpanded({
                    ...prevData,
                    id: e.id,
                  });
                }}
                onUpdateChartType={handleUpdateChartType}
              />
            ))}

          {graphsList?.length === 0 && !isLoading && (
            <NoMatchingRecords title="No charts available" />
          )}
        </div>
      </div>

      <UnderLyingDataModal
        isVisible={
          showUnderLyingDataModal.type === 'under-lying-data-modal' &&
          showUnderLyingDataModal.isVisible
        }
        tableType={showUnderLyingDataModal?.tableType}
        id={showUnderLyingDataModal?.id}
        label={showUnderLyingDataModal?.title}
        data={graphsList}
        page={page}
        setPage={setPage}
        onClose={() => {
          setShowUnderLyingDataModal({
            type: '',
            isVisible: false,
          });
        }}
      />
    </>
  );
}

export default React.memo(GraphSection);
