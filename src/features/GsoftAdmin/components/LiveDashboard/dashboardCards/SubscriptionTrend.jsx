import React, { useEffect, useState, useRef } from 'react';
import Chart from 'react-apexcharts';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import { mergeApexChartsConfig } from '../../../../../common/utils/apexChartsConfig';

function SubscriptionTrend({ dashboardFilter, isLoading }) {
  const isFirstRender = useRef(true);
  const [cancelationRate, setCancelationRate] = useState('');
  const [acquisitionRate, setAcquisitionRate] = useState('');

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (dashboardFilter && dashboardFilter.label) {
      const newData = { cancelation: '', acquisition: '' };
      setCancelationRate(newData.cancelation);
      setAcquisitionRate(newData.acquisition);
    }
  }, [dashboardFilter]);

  const getDateRangeDisplay = () => {
    if (
      dashboardFilter?.label === 'Custom' &&
      dashboardFilter?.fromDate &&
      dashboardFilter?.toDate
    ) {
      return ` (${dashboardFilter.fromDate} to ${dashboardFilter.toDate})`;
    }
    return '';
  };

  const subscriptionOptions = mergeApexChartsConfig({
    chart: { type: 'donut' },
    labels: ['Cancelation Rate', 'Active Subscriptions'],
    colors: ['#D72626', '#E5E5E5'],
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
          labels: { show: false },
        },
      },
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    tooltip: { enabled: false },
    states: { hover: { filter: { type: 'none' } } },
  });

  const subscriptionSeries = [cancelationRate, 100 - cancelationRate];

  const newSubscriptionOptions = mergeApexChartsConfig({
    chart: { type: 'donut' },
    labels: ['Acquisition Rate', 'Remaining'],
    colors: ['#0FA779', '#E5E5E5'],
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
          labels: { show: false },
        },
      },
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    tooltip: { enabled: false },
    states: { hover: { filter: { type: 'none' } } },
  });

  const newSubscriptionSeries = [acquisitionRate, 100 - acquisitionRate];

  return (
    <div className="col-md-12 col-lg-4 mt-3 mt-lg-0">
      <div className="bg-white rounded shadow-3 border p-3">
        <p className="text-black-fs-14px fw-medium">Subscription Trend{getDateRangeDisplay()}</p>

        {!isLoading ? (
          <div className="row">
            <div className="col-md-6">
              <div className="d-flex flex-column align-items-center position-relative">
                <div
                  className="position-relative"
                  style={{ width: '153px', height: '153px', marginBottom: '20px' }}
                >
                  <Chart
                    options={subscriptionOptions}
                    series={subscriptionSeries}
                    type="donut"
                    height={195}
                    key={`chart-cancelation-${dashboardFilter?.label || 'default'}`}
                  />
                  <div
                    className="d-flex justify-content-center align-items-center position-absolute"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      fontSize: '1.4rem',
                      fontWeight: 'bold',
                      color: '#000',
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none',
                    }}
                  >
                    {/* {cancelationRate?.toFixed(2)}% */}
                    {0}%
                  </div>
                </div>
                <p className="text-center fw-medium">
                  Subscription <br /> Cancelation Rate
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex flex-column align-items-center position-relative">
                <div
                  className="position-relative"
                  style={{ width: '153px', height: '153px', marginBottom: '20px' }}
                >
                  <Chart
                    options={newSubscriptionOptions}
                    series={newSubscriptionSeries}
                    type="donut"
                    height={195}
                    key={`chart-acquisition-${dashboardFilter?.label || 'default'}`}
                  />
                  <div
                    className="d-flex justify-content-center align-items-center position-absolute"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      fontSize: '1.4rem',
                      fontWeight: 'bold',
                      color: '#000',
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none',
                    }}
                  >
                    {/* {acquisitionRate?.toFixed(2)}% */}
                    {0}%
                  </div>
                </div>
                <p className="text-center fw-medium">
                  New subscription <br /> acquired rate
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: '226px' }}
          >
            <SpinningLoader />
          </div>
        )}
      </div>
    </div>
  );
}

export default SubscriptionTrend;
