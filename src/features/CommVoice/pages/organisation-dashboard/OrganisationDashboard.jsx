import React, { useEffect, useState } from 'react';
import { Tooltip } from 'react-tooltip';
import Layout from '../../../../common/layout';
import DashboardTab from '../../components/dashboard/DashboardTab';
import DonutChart from '../../components/dashboard/DonutChart';
import PieChart from '../../components/dashboard/PieChart';
import '../../../../styles/scss/components/dashboard/dashboard.scss';

function OrganisationDashboard() {
  const [chartdata, setChartdata] = useState({
    donutChartData: {
      in_progress: 0,
      in_queue: 0,
      out_progress: 0,
      total_calls: 0,
      labels: [],
      series: [],
    },
    PieChartData: {
      in_progress: 0,
      in_queue: 0,
      out_progress: 0,
      total_calls: 0,
      labels: [],
      series: [],
    },
    isLoading: false,
  });
  const [refreshLive, setRefreshLive] = useState(false);
  const [refreshPerformance, setRefreshPerformance] = useState(false);

  useEffect(() => {
    setChartdata({
      donutChartData: {
        in_progress: 0,
        in_queue: 0,
        out_progress: 0,
        total_calls: 0,
        labels: ['In Progress', 'In Queue', 'In Progress'],
        series: [10, 30, 60],
      },
      PieChartData: {
        in_progress: 0,
        in_queue: 0,
        out_progress: 0,
        total_calls: 0,
        labels: ['In Progress', 'In Queue', 'In Progress'],
        series: [20, 50, 30],
      },
      isLoading: false,
    });
  }, [refreshLive, refreshPerformance]);

  return (
    <Layout
      headerTitle="Dashboard"
      title="Organization Admin"
      favIcon="/assets/favIcons/organization_admin_fav.ico"
      sideNavIcon="/assets/sidenav/admin-g-logo.svg"
    >
      <div className="wrapper p-3 p-md-18px mt-66px ms-md-0 ms-lg-65px dashboard__h-fit scroll-custom">
        <div className="w-100 h-100">
          <DashboardTab>
            <div className="row">
              <div className="col-lg-6 mb-lg-0 mb-3 pe-lg-1">
                <div className="bg-white rounded shadow-3 rounded p-4 livecall__status__chart__outer">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2 position-relative">
                      <span className="loader-live" />
                      <span className="fs-14px fw-500 ms-3">Live Calls</span>
                    </div>
                    <div>
                      <div
                        className="refresh__btn d-flex align-items-center justify-content-center cursor-pointer"
                        data-tooltip-id="tooltip-refresh-1"
                        aria-label="Refresh"
                        onClick={() => setRefreshLive(!refreshLive)}
                      >
                        <img src="/dashboard/refresh__icon.svg" alt="" />
                      </div>
                      <Tooltip id="tooltip-refresh-1" content="Refresh" place="top" />
                    </div>
                  </div>
                  <div className="d-flex flex-column flex-md-row align-items-center">
                    <div>
                      <DonutChart data={chartdata?.donutChartData} refreshLive={refreshLive} />
                    </div>
                    <div className="d-flex flex-column">
                      <p className="mb-2 text-primary fw-medium">Incoming</p>
                      <div className="d-flex align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <span className="chart chart-yellow mb-2" />
                          <p className="mb-2">In Progress</p>
                        </div>
                        <div className="ms-auto">
                          <p className="mb-2 text-primary fw-bolder ms-4">
                            {chartdata?.donutChartData?.in_progress}
                          </p>
                        </div>
                      </div>

                      <div className="d-flex align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <span className="chart chart-blue mb-2" />
                          <p className="mb-2">In Queue</p>
                        </div>
                        <div className="ms-auto">
                          <p className="mb-2 text-primary fw-bolder ms-4">
                            {chartdata?.donutChartData?.in_queue}
                          </p>
                        </div>
                      </div>

                      <p className="mb-2 text-primary fw-medium mt-2">Outgoing</p>
                      <div className="d-flex align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <span className="chart chart-orange mb-2" />
                          <p className="mb-2">In Progress</p>
                        </div>
                        <div className="ms-auto">
                          <p className="mb-2 text-primary fw-bolder ms-4">
                            {chartdata?.donutChartData?.out_progress}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="bg-white rounded shadow-3 rounded p-4 livecall__status__chart__outer">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2 position-relative">
                      <span className="loader-live" />
                      <span className="fs-14px fw-500 ms-3">Live Agent Status</span>
                    </div>
                    <div>
                      <div
                        className="refresh__btn d-flex align-items-center justify-content-center cursor-pointer"
                        data-tooltip-id="tooltip-refresh-2"
                        aria-label="Refresh"
                        onClick={() => setRefreshPerformance(!refreshPerformance)}
                      >
                        <img src="/dashboard/refresh__icon.svg" alt="" />
                      </div>
                      <Tooltip id="tooltip-refresh-2" content="Refresh" place="top" />
                    </div>
                  </div>
                  <div className="d-flex flex-column flex-md-row align-items-center">
                    <div>
                      <PieChart
                        data={chartdata?.PieChartData}
                        refreshPerformance={refreshPerformance}
                      />
                    </div>
                    <div className="d-flex flex-column">
                      <p className="mb-2 text-primary fw-medium">Incoming</p>
                      <div className="d-flex align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <span className="chart chart-dark-blue mb-2" />
                          <p className="mb-2">In Progress</p>
                        </div>
                        <div className="ms-auto">
                          <p className="mb-2 text-primary fw-bolder ms-4">
                            {chartdata?.PieChartData?.in_progress}
                          </p>
                        </div>
                      </div>

                      <div className="d-flex align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <span className="chart chart-violet mb-2" />
                          <p className="mb-2">In Queue</p>
                        </div>
                        <div className="ms-auto">
                          <p className="mb-2 text-primary fw-bolder ms-4">
                            {chartdata?.PieChartData?.in_queue}
                          </p>
                        </div>
                      </div>

                      <p className="mb-2 text-primary fw-medium mt-2">Outgoing</p>
                      <div className="d-flex align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <span className="chart chart-light-blue mb-2" />
                          <p className="mb-2">In Progress</p>
                        </div>
                        <div className="ms-auto">
                          <p className="mb-2 text-primary fw-bolder ms-4">
                            {chartdata?.PieChartData?.in_progress}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DashboardTab>
        </div>
      </div>
    </Layout>
  );
}

export default OrganisationDashboard;
