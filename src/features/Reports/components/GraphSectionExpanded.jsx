/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React from 'react';
import ReactApexChart from 'react-apexcharts';
import ReportHeader from './ReportHeader';
import ExpandedChart from './ExpandedChartComponents/ExpandedChart';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function GraphSectionExpanded({
  type = '',
  isExpanded = false,
  title = '',
  options,
  series,
  activechartType = '',
  onChartMinimize,
  onChartExpanded,
  isLoading,
  graphsList,
  setGraphsList,
}) {
  const handleMaximizeChart = React.useCallback(
    (e) => {
      onChartExpanded({
        ...e,
      });
    },
    [onChartExpanded]
  );

  const handleUpdateChartType = (e) => {
    setGraphsList((prevItems) =>
      prevItems.map((item) => {
        if (item.id === e.id) {
          return {
            ...item,
            chartType: e.type,
            options: {
              chart: e.chartDetails.chart,
              xaxis: e.chartDetails.xaxis,
              legend: e.chartDetails.legend,
              stroke: e.chartDetails.stroke,
              markers: e.chartDetails.markers,
              yaxis: e.chartDetails.yaxis,
              grid: e.chartDetails.grid,
            },
          };
        }
        return item;
      })
    );
  };

  if (isExpanded) {
    return (
      <>
        <ExpandedChart
          activechartType={activechartType}
          title={title}
          options={options}
          series={series}
          onChartMinimize={onChartMinimize}
        />
        <div className="col-lg-12 p-4 pt-0">
          <div className="selct__graph__outer">
            <div className="row">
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
                graphsList?.map((e) => (
                  <div className="col-lg-4" key={e.id}>
                    <div className="analytics-expand-division">
                      <div
                        className={`bg-white rounded shadow-1 rounded p-3 analytics-graph livecall__status__chart__outer ${
                          e?.type === type ? 'active' : ''
                        }`}
                      >
                        <ReportHeader
                          id={e.id}
                          type={e.type}
                          title={e?.title}
                          onChartExpanded={() => {
                            handleMaximizeChart({
                              id: e.id,
                              options: e.options,
                              series: e.series,
                              chartType: e?.chartType,
                              type: e?.type,
                            });
                          }}
                          onUpdateChartType={handleUpdateChartType}
                          colors={e.colors}
                        />

                        <div>
                          <div>
                            <ReactApexChart
                              options={e?.options}
                              series={e?.series}
                              type={e?.chartType}
                              height={200}
                            />
                          </div>
                        </div>

                        <div className="d-flex justify-content-center">
                          <p className="mb-0 text-secondary">Time Period - By Month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              {graphsList?.length === 0 && !isLoading && <NoMatchingRecords />}
            </div>
          </div>
        </div>
      </>
    );
  }
  return null;
}

export default GraphSectionExpanded;
