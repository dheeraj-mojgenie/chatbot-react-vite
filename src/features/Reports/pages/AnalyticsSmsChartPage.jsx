/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ListCallByQueueStatus,
  ListCallByStatus,
  ListCallsByDuration,
  ListCallsByWaitingTime,
  ListTransferedCallByStatus,
} from '../../../common/api-collection/Telephony/Reports/CallSummaryReport';
import { CallReportsList } from '../data/chart-data';
import Layout from '../../../common/layout';
import SubHead from '../components/SubHead';
import ReportConfigurationHeader from '../components/ReportConfigurationHeader';
import AnalyticsFilter from '../components/AnalyticsFilter';
import CardSettings from '../components/CardSettings';
import GraphSection from '../components/GraphSection';
import TabsSection from '../components/TabsSection';
import GraphSectionExpanded from '../components/GraphSectionExpanded';
import TabSectionExpanded from '../components/TabSectionExpanded';
import '../../../styles/scss/pages/analytics-dashboard/analytics_graph.scss';
import '../../../styles/scss/pages/analytics-dashboard/analytic-expand.scss';

function AnalyticsSmsChartPage() {
  const params = useParams();

  const getReportNameByUrl = (url) => {
    const report = CallReportsList?.find((item) => item.url === url);
    return report ? report.name : null;
  };

  const [filterStore, setfilterStore] = useState({
    dateRange: '2024-01-01,2025-01-1',
    type: 'This Month',
  });

  const [filterData, setFilterData] = useState({
    dateRange: '2024-01-01,2025-01-1',
    type: 'This Month',
  });

  const [isFilterApplied, setIsFilterApplied] = useState({
    state: false,
    pageFilters: {
      isApplied: false,
      isEditing: false,
    },
    reportFilters: {
      isApplied: false,
    },
    cardFilters: {
      isApplied: false,
    },
    pageFiltersEdit: {
      isApplied: false,
    },
    isEditing: false,
  });

  const [isViewExpanded, setIsViewExpanded] = useState({ isExpanded: false, type: '', data: {} });

  const [cardViewType, setCardViewType] = useState('graph-view');

  const [show, setShow] = useState({
    type: '',
    isVisible: false,
  });

  const [incomingCallsByStatusList, setIncomingCallsByStatus] = useState({
    IncomingCallsByStatus: {},
    data: [],
  });

  const [outgoingCallsByStatusList, setOutgoingCallsByStatusList] = useState({
    outgoingCallsByStatus: {},
    data: [],
  });

  const [transferedCallByStatusList, setTransferedCallByStatusList] = useState({
    transferedCallByStatus: {},
    data: [],
  });

  const [callByQueueStatusList, setCallByQueueStatusList] = useState({
    transferedCallByStatus: {},
    data: [],
  });

  const [callsByDurationList, setCallsByDurationList] = useState({
    callsByDuration: {},
    data: [],
  });

  const [callsByWaitingTimeList, setCallsByWaitingTime] = useState({
    callsByWaitingTime: {},
    data: [],
  });

  const [page, setPage] = useState({
    per_page: 1,
    total_pages: 1,
    current_page: 1,
  });

  const handleUnderLyingDataModal = () => {
    setShow({
      type: '',
      isVisible: false,
    });
  };

  const handleApplyFilter = () => {
    setFilterData(filterStore);
    setIsFilterApplied({
      state: true,
      pageFilters: {
        isApplied: false,
      },
      reportFilters: {
        isApplied: false,
      },
      cardFilters: {
        isApplied: false,
      },
      isEditing: false,
    });
  };

  const handleCloseFilter = () => {
    setIsFilterApplied({
      state: false,
      pageFilters: {
        isApplied: false,
      },
      reportFilters: {
        isApplied: false,
      },
      cardFilters: {
        isApplied: false,
      },
    });
  };

  const handleUpdateFilter = (type) => {
    setFilterData(filterStore);
    if (type === 'page-filters') {
      setIsFilterApplied({
        ...isFilterApplied,
        pageFilters: { isApplied: !isFilterApplied.pageFilters.isApplied },
      });
    }
    if (type === 'report-filters') {
      setIsFilterApplied({
        ...isFilterApplied,
        reportFilters: { isApplied: !isFilterApplied.reportFilters.isApplied },
      });
    }
    if (type === 'card-filters') {
      setIsFilterApplied({
        ...isFilterApplied,
        cardFilters: { isApplied: !isFilterApplied.cardFilters.isApplied },
      });
    }
    if (type === 'edit') {
      setIsFilterApplied({
        ...isFilterApplied,
        isEditing: true,
      });
    }
    if (type === 'page-filters-edit') {
      setIsFilterApplied({
        ...isFilterApplied,
        pageFiltersEdit: !isFilterApplied?.pageFiltersEdit,
      });
    }
  };

  useEffect(() => {
    ListCallByStatus('', 'incoming', 'weekly').then((response) => {
      setIncomingCallsByStatus({
        IncomingCallsByStatus: response.periodical_data,
        data: response.data,
        pagination: response.meta.pagination,
      });
    });

    ListCallByStatus('', 'outgoing', 'weekly').then((response) => {
      setOutgoingCallsByStatusList({
        outgoingCallsByStatus: response.periodical_data,
        data: response.data,
        pagination: response.meta.pagination,
      });
    });

    ListTransferedCallByStatus('', '', 'weekly').then((response) => {
      setTransferedCallByStatusList({
        transferedCallByStatus: response.periodical_data,
        data: response.data,
        pagination: response.meta.pagination,
      });
    });

    ListCallByQueueStatus('weekly').then((response) => {
      setCallByQueueStatusList({
        callByQueueStatus: response.periodical_data,
        data: response.data,
        pagination: response.meta.pagination,
      });
    });

    ListCallsByDuration('weekly').then((response) => {
      setCallsByDurationList({
        callsByDuration: response.periodical_data,
        data: response.data,
        pagination: response.meta.pagination,
      });
    });

    ListCallsByWaitingTime('weekly').then((response) => {
      setCallsByWaitingTime({
        callsByWaitingTime: response.periodical_data,
        data: response.data,
        pagination: response.meta.pagination,
      });
    });
  }, []);

  return (
    <Layout
      title="comm voice"
      headerTitle="Analytic Reports"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/comm-voice-logo.svg"
    >
      <div className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit flows-pad-mob">
        <div className="col-lg-12">
          <div className="row h-100">
            <div className="col-12">
              <div className="row">
                <div className="analytics-header-outer">
                  <SubHead
                    title={getReportNameByUrl(params?.id) || 'Call Summary Report'}
                    cardViewType={cardViewType}
                    setCardViewType={setCardViewType}
                    handleApplyFilter={handleApplyFilter}
                    isFilterApplied={isFilterApplied}
                  />
                </div>
                <div className="report__config__header__outer d-none">
                  <ReportConfigurationHeader />
                </div>

                <div className="main-body">
                  <div className="main-body-analytics scroll__desktop bg-white shadow-1 rounded-bottom">
                    <div className={`row ${isViewExpanded.isExpanded === false ? '' : 'd-none'}`}>
                      {cardViewType === 'graph-view' && (
                        <GraphSection
                          incomingCallsByStatusList={incomingCallsByStatusList}
                          outgoingCallsByStatusList={outgoingCallsByStatusList}
                          transferedCallByStatusList={transferedCallByStatusList}
                          callByQueueStatusList={callByQueueStatusList}
                          callsByDurationList={callsByDurationList}
                          callsByWaitingTimeList={callsByWaitingTimeList}
                          setPage={setPage}
                          showUnderLyingDataModal={show}
                          setShow={setShow}
                          pageType="sms"
                          handleUnderLyingDataModal={handleUnderLyingDataModal}
                          onChartExpanded={(data) => {
                            setIsViewExpanded({
                              isExpanded: true,
                              type: 'chart',
                              data,
                            });
                          }}
                          isFilterApplied={isFilterApplied}
                          filterData={filterData}
                        />
                      )}

                      {cardViewType === 'table-view' && (
                        <TabsSection
                          incomingCallsByStatusList={incomingCallsByStatusList}
                          transferedCallByStatusList={transferedCallByStatusList}
                          callsByWaitingTimeList={callsByWaitingTimeList}
                          outgoingCallsByStatusList={outgoingCallsByStatusList}
                          callByQueueStatusList={callByQueueStatusList}
                          callsByDurationList={callsByDurationList}
                          onChartExpanded={(data) => {
                            setIsViewExpanded({
                              isExpanded: true,
                              type: 'tabs',
                              data,
                            });
                          }}
                          isFilterApplied={isFilterApplied}
                        />
                      )}

                      {isFilterApplied.state && (
                        <AnalyticsFilter
                          isFilterApplied={isFilterApplied}
                          setIsFilterApplied={setIsFilterApplied}
                          handleCloseFilter={handleCloseFilter}
                          handleUpdateFilter={handleUpdateFilter}
                          handleFilterAction={handleCloseFilter}
                          updateDateRange={setfilterStore}
                        />
                      )}
                      <CardSettings />
                    </div>
                    <div className={`row ${isViewExpanded.isExpanded ? '' : 'd-none'}`}>
                      {isViewExpanded.type === 'chart' && (
                        <GraphSectionExpanded
                          type={isViewExpanded?.data?.type}
                          isExpanded={isViewExpanded.isExpanded}
                          title={isViewExpanded?.data?.title}
                          options={isViewExpanded?.data?.options}
                          series={isViewExpanded?.data?.series}
                          activechartType={isViewExpanded?.data?.chartType}
                          filterData={filterData}
                          onChartMinimize={() => {
                            setIsViewExpanded({
                              isExpanded: false,
                              type: '',
                              data: {},
                            });
                          }}
                          onChartExpanded={(data) => {
                            setIsViewExpanded({
                              isExpanded: true,
                              type: 'chart',
                              data,
                            });
                          }}
                        />
                      )}

                      {isViewExpanded.type === 'tabs' && (
                        <TabSectionExpanded
                          activeType={isViewExpanded?.data?.chartType}
                          incomingCallsByStatusList={incomingCallsByStatusList.data}
                          transferedCallByStatusList={transferedCallByStatusList.data}
                          outgoingCallsByStatusList={outgoingCallsByStatusList.data}
                          callByQueueStatusList={callByQueueStatusList.data}
                          callsByDurationList={callsByDurationList.data}
                          title={isViewExpanded?.data?.title}
                          listData={isViewExpanded?.data?.filteredData}
                          cols={isViewExpanded?.data?.cols}
                          colKeys={isViewExpanded?.data?.colKeys}
                          onChartMinimize={() => {
                            setIsViewExpanded({
                              isExpanded: false,
                              type: 'tabs',
                              data: { filteredData: [] },
                            });
                          }}
                          onChartExpanded={(data) => {
                            const sanitizedData = {
                              chartType: data.chartType,
                              title: data.title,
                              filteredData: JSON.parse(JSON.stringify(data.filteredData)),
                              cols: data.cols,
                              colKeys: data.colKeys,
                            };
                            setIsViewExpanded({
                              isExpanded: true,
                              type: 'tabs',
                              data: sanitizedData,
                            });
                          }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AnalyticsSmsChartPage;
