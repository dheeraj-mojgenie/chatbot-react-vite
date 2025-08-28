/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  AbandonmentCallMetricsGraphs,
  AgentPerformanceReportGraphs,
  CallCenterHealthReportGraphs,
  CallReportsList,
  CallSummaryReportGraphs,
  CallVolumeAnalysisReportGraphs,
  ServiceLevelMetricsReportGraphs,
} from '../data/chart-data';
import {
  ListAverageWaitingTimeReport,
  ListPaginatedCombinedReport,
} from '../../../common/api-collection/Telephony/Reports/CallReport';
import useStore from '../store';
import Layout from '../../../common/layout';
import SubHead from '../components/SubHead';
import ReportConfigurationHeader from '../components/ReportConfigurationHeader';
import AnalyticsFilter from '../components/AnalyticsFilter';
import GraphSection from '../components/GraphSection';
import TabsSection from '../components/TabsSection';
import GraphSectionExpanded from '../components/GraphSectionExpanded';
import TabSectionExpanded from '../components/TabSectionExpanded';
import '../../../styles/scss/pages/analytics-dashboard/analytics_graph.scss';
import '../../../styles/scss/pages/analytics-dashboard/analytic-expand.scss';

function AnalyticsChartPage() {
  const params = useParams();
  const { filterUpdate } = useStore();
  const [graphsList, setGraphsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(false);
  const [reportsPage, setReportsPage] = useState(1);
  const [cardViewType, setCardViewType] = useState('graph-view');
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
  const [isMobile, setIsMobile] = useState(window.innerWidth < 991);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 991;
      setIsMobile(mobile);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const transformArrayToObject = (data) => {
    if (!data || data.length === 0) return {};
    const keys = Object.keys(data[0]).filter((key) => key !== 'total');
    const result = {};
    keys.forEach((key) => {
      result[key] = data.map((item) => item[key]);
    });
    return result;
  };

  const handleApplyFilter = () => {
    setRefreshKey((pre) => !pre);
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
      pageFiltersEdit: false,
    });
  };

  const handleUpdateFilter = (type) => {
    if (type === 'page-filters') {
      setIsFilterApplied({
        ...isFilterApplied,
        pageFilters: { isApplied: !isFilterApplied?.pageFilters?.isApplied },
      });
    }
    if (type === 'report-filters') {
      setIsFilterApplied({
        ...isFilterApplied,
        reportFilters: { isApplied: !isFilterApplied?.reportFilters?.isApplied },
      });
    }
    if (type === 'card-filters') {
      setIsFilterApplied({
        ...isFilterApplied,
        cardFilters: { isApplied: !isFilterApplied?.cardFilters?.isApplied },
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
      isEditing: false,
      pageFiltersEdit: false,
    });
  };

  function getReportNameByUrl(url) {
    const report = CallReportsList?.find((item) => item.url === url);
    return report ? report.name : null;
  }

  function combineDefaultChartAndApiData(chartsArray, updates) {
    const updatedArray = JSON.parse(JSON.stringify(chartsArray));
    updates.forEach((update) => {
      const { id, keyPath, newData } = update;
      const chart = updatedArray.find((item) => item.id === id);
      if (!chart) return;
      const keys = keyPath.split('.');
      let current = chart;
      for (let i = 0; i < keys.length - 1; i += 1) {
        const key = keys[i];
        if (!Number.isNaN(Number(key))) {
          const index = parseInt(key, 10);
          if (!current[index]) {
            current[index] = {};
          }
          current = current[index];
        } else {
          if (!current[key]) {
            current[key] = {};
          }
          current = current[key];
        }
      }
      const finalKey = keys[keys.length - 1];
      if (!Number.isNaN(Number(finalKey))) {
        current[parseInt(finalKey, 10)] = newData;
      } else {
        current[finalKey] = newData;
      }
    });
    return updatedArray;
  }

  function addKeysToCombinedTableReport(array, newProps) {
    return array.map((item) => ({
      ...item,
      ...newProps,
    }));
  }

  function abandonedTableData(data) {
    return data.map((item) => {
      const missed = item.missed_calls || 0;
      const total = item.total || 0;

      const missedPercentage = total > 0 ? `${((missed / total) * 100).toFixed(2)}%` : '0%';

      return {
        ...item,
        OfCallsAbandoned: missedPercentage,
        callsMinuits: 0,
        status: 'Call Abandoned',
      };
    });
  }

  useEffect(() => {
    const fetchCallData = async () => {
      try {
        setIsLoading(true);
        const search = '';
        const type = 'all';
        const { dateRange } = filterUpdate;
        const period = 'custom';
        const perPage = 10;

        const CombinedReport = await ListPaginatedCombinedReport(
          search,
          type,
          dateRange,
          period,
          perPage,
          reportsPage
        )?.then((response) => response);

        const AverageWaitTime = await ListAverageWaitingTimeReport(
          search,
          type,
          dateRange,
          period,
          perPage,
          reportsPage
        )?.then((response) => response);

        const incomingChartData = transformArrayToObject(CombinedReport?.periodical_data?.incoming);
        const outgoingChartData = transformArrayToObject(CombinedReport?.periodical_data?.outgoing);
        const AverageWaitTimeChartData = transformArrayToObject(AverageWaitTime?.data);

        const incomingTableInData = addKeysToCombinedTableReport(
          CombinedReport?.data?.incoming?.items,
          {
            status: 'Answered Calls',
          }
        );

        const incomingTableOutData = addKeysToCombinedTableReport(
          CombinedReport?.data?.incoming?.items,
          {
            status: 'Not Attended',
          }
        );

        const outgoingTableData = addKeysToCombinedTableReport(
          CombinedReport?.data?.outgoing?.items,
          {
            status: 'Outgoing',
          }
        );

        const AverageWaitTimeTableData = addKeysToCombinedTableReport(AverageWaitTime?.details, {
          status: 'Average',
        });

        const abandonedCallsTableData = abandonedTableData(CombinedReport?.data?.incoming?.items);

        const callSummaryReportUpdatedArray = combineDefaultChartAndApiData(
          CallSummaryReportGraphs,
          [
            { id: 1, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 1, keyPath: 'series.0.data', newData: incomingChartData?.answered_calls },
            { id: 1, keyPath: 'series.1.data', newData: incomingChartData?.missed_calls },
            { id: 1, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 1, keyPath: 'columns', newData: ['Name', 'Date', 'No. Calls', 'Status'] },

            { id: 2, keyPath: 'options.xaxis.categories', newData: outgoingChartData?.label },
            { id: 2, keyPath: 'series.0.data', newData: outgoingChartData?.connected_calls },
            { id: 2, keyPath: 'series.1.data', newData: outgoingChartData?.failed_calls },
            { id: 2, keyPath: 'underlyingData', newData: outgoingTableData },
            { id: 2, keyPath: 'columns', newData: ['Name', 'Date', 'No. Calls', 'Status'] },

            {
              id: 3,
              keyPath: 'options.xaxis.categories',
              newData: incomingChartData?.label,
            },
            { id: 3, keyPath: 'series.0.data', newData: [] },
            { id: 3, keyPath: 'series.1.data', newData: [] },
            { id: 3, keyPath: 'underlyingData', newData: [] },
            { id: 3, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 4, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 4, keyPath: 'series.0.data', newData: [] },
            { id: 4, keyPath: 'series.1.data', newData: [] },
            { id: 4, keyPath: 'underlyingData', newData: [] },
            { id: 4, keyPath: 'columns', newData: ['Name', 'Time', 'No. Calls', 'Status'] },

            { id: 5, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 5, keyPath: 'series.0.data', newData: [] },
            { id: 5, keyPath: 'series.1.data', newData: [] },
            { id: 5, keyPath: 'underlyingData', newData: [] },
            { id: 5, keyPath: 'columns', newData: ['Name', 'Date', 'Calls Minuits', 'Status'] },

            {
              id: 6,
              keyPath: 'options.xaxis.categories',
              newData: AverageWaitTimeChartData?.label,
            },
            { id: 6, keyPath: 'series.0.data', newData: AverageWaitTimeChartData?.call_count },
            { id: 6, keyPath: 'underlyingData', newData: AverageWaitTimeTableData },
            { id: 6, keyPath: 'columns', newData: ['Name', 'Time', 'No. Calls', 'Status'] },
          ]
        );

        const AgentPerformanceReportUpdatedArray = combineDefaultChartAndApiData(
          AgentPerformanceReportGraphs,
          [
            { id: 1, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 1, keyPath: 'series.0.data', newData: incomingChartData?.answered_calls },
            { id: 1, keyPath: 'series.1.data', newData: incomingChartData?.missed_calls },
            { id: 1, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 1, keyPath: 'columns', newData: ['Agent', 'Date', 'No. Calls', 'Status'] },

            { id: 2, keyPath: 'options.xaxis.categories', newData: outgoingChartData?.label },
            { id: 2, keyPath: 'series.0.data', newData: outgoingChartData?.connected_calls },
            { id: 2, keyPath: 'series.1.data', newData: outgoingChartData?.failed_calls },
            { id: 2, keyPath: 'underlyingData', newData: outgoingTableData },
            { id: 2, keyPath: 'columns', newData: ['Agent', 'Date', 'No. Calls', 'Status'] },

            { id: 3, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 3, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 3, keyPath: 'underlyingData', newData: CombinedReport?.data?.incoming?.items },
            { id: 3, keyPath: 'columns', newData: ['Agent', 'Time Period', 'No. Calls'] },

            { id: 4, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 4, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 4, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 4, keyPath: 'columns', newData: ['Agent', 'Time Period', 'No. Calls', 'Status'] },

            { id: 5, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 5, keyPath: 'series.0.data', newData: [] },
            { id: 5, keyPath: 'series.1.data', newData: [] },
            { id: 5, keyPath: 'underlyingData', newData: [] },
            {
              id: 5,
              keyPath: 'columns',
              newData: ['Name', 'Time Period', 'Calls Minuits', 'Status'],
            },
          ]
        );

        const CallCenterHealthReportUpdatedArray = combineDefaultChartAndApiData(
          CallCenterHealthReportGraphs,
          [
            { id: 1, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 1, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 1, keyPath: 'underlyingData', newData: incomingTableOutData },
            { id: 1, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 2, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 2, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 2, keyPath: 'underlyingData', newData: abandonedCallsTableData },
            {
              id: 2,
              keyPath: 'columns',
              newData: ['Name', '% Of Calls Abandoned', 'Calls Minuits', 'Status'],
            },

            { id: 3, keyPath: 'options.labels', newData: [] },
            { id: 3, keyPath: 'series', newData: [] },
            { id: 3, keyPath: 'underlyingData', newData: [] },
            { id: 3, keyPath: 'columns', newData: ['Name', 'Time', 'Voice mails', 'Total mails'] },

            { id: 4, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 4, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 4, keyPath: 'underlyingData', newData: [] },

            { id: 4, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 5, keyPath: 'options.xaxis.categories', newData: outgoingChartData?.label },
            { id: 5, keyPath: 'series.0.data', newData: outgoingChartData?.connected_calls },
            { id: 5, keyPath: 'series.1.data', newData: outgoingChartData?.failed_calls },
            { id: 5, keyPath: 'underlyingData', newData: outgoingTableData },
            { id: 5, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 6, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 6, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 6, keyPath: 'underlyingData', newData: CombinedReport?.data?.incoming?.items },
            { id: 6, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls'] },

            { id: 7, keyPath: 'options.labels', newData: [] },
            { id: 7, keyPath: 'series', newData: [] },
            { id: 7, keyPath: 'underlyingData', newData: [] },
            { id: 7, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 8, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 8, keyPath: 'series.0.data', newData: [] },
            { id: 8, keyPath: 'series.1.data', newData: [] },
            { id: 8, keyPath: 'underlyingData', newData: [] },
            { id: 8, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },
          ]
        );

        const CallVolumeAnalysisReportUpdatedArray = combineDefaultChartAndApiData(
          CallVolumeAnalysisReportGraphs,
          [
            { id: 1, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 1, keyPath: 'series.0.data', newData: [] },
            { id: 1, keyPath: 'series.1.data', newData: incomingChartData?.answered_calls },
            { id: 1, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 1, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 2, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 2, keyPath: 'series.0.data', newData: [] },
            { id: 2, keyPath: 'series.1.data', newData: incomingChartData?.answered_calls },
            { id: 2, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 2, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 3, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 3, keyPath: 'series.0.data', newData: [] },
            { id: 3, keyPath: 'series.1.data', newData: incomingChartData?.answered_calls },
            { id: 3, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 3, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 4, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 4, keyPath: 'series.0.data', newData: [] },
            { id: 4, keyPath: 'series.1.data', newData: incomingChartData?.answered_calls },
            { id: 4, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 4, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },
          ]
        );

        const AbandonmentCallMetricsUpdatedArray = combineDefaultChartAndApiData(
          AbandonmentCallMetricsGraphs,
          [
            { id: 1, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 1, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 1, keyPath: 'underlyingData', newData: incomingTableOutData },
            {
              id: 1,
              keyPath: 'columns',
              newData: ['Name', '% Of Calls Abandoned', 'Calls Minuits', 'Status'],
            },

            { id: 2, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 2, keyPath: 'series.0.data', newData: [] },
            { id: 2, keyPath: 'underlyingData', newData: [] },
            {
              id: 2,
              keyPath: 'columns',
              newData: ['Name', '% Of Calls Abandoned', 'Calls Minuits', 'Status'],
            },

            { id: 3, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 3, keyPath: 'series.0.data', newData: [] },
            { id: 3, keyPath: 'series.1.data', newData: [] },
            { id: 3, keyPath: 'series.2.data', newData: [] },
            { id: 3, keyPath: 'series.3.data', newData: [] },
            { id: 3, keyPath: 'underlyingData', newData: [] },
            {
              id: 3,
              keyPath: 'columns',
              newData: ['Name', 'Time Period', 'No. Calls', 'Status'],
            },

            { id: 4, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 4, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 4, keyPath: 'underlyingData', newData: [] },
            { id: 4, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 5, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 5, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 5, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 5, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls'] },

            { id: 6, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 6, keyPath: 'series.0.data', newData: [] },
            { id: 6, keyPath: 'underlyingData', newData: [] },
            { id: 6, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },
          ]
        );

        const ServiceLevelMetricsReportUpdatedArray = combineDefaultChartAndApiData(
          ServiceLevelMetricsReportGraphs,
          [
            {
              id: 1,
              keyPath: 'options.xaxis.categories',
              newData: AverageWaitTimeChartData?.label,
            },
            { id: 1, keyPath: 'series.0.data', newData: [] },
            { id: 1, keyPath: 'series.1.data', newData: [] },
            { id: 1, keyPath: 'underlyingData', newData: [] },
            { id: 1, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 2, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 2, keyPath: 'series.0.data', newData: [] },
            { id: 2, keyPath: 'underlyingData', newData: [] },
            {
              id: 2,
              keyPath: 'columns',
              newData: ['Name', '% Of Calls time to answer', 'Calls Minuits', 'Status'],
            },

            { id: 3, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 3, keyPath: 'series.0.data', newData: incomingChartData?.answered_calls },
            { id: 3, keyPath: 'series.1.data', newData: incomingChartData?.missed_calls },
            { id: 3, keyPath: 'underlyingData', newData: incomingTableInData },
            { id: 3, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 4, keyPath: 'options.xaxis.categories', newData: [] },
            { id: 4, keyPath: 'series.0.data', newData: [] },
            { id: 4, keyPath: 'series.1.data', newData: [] },
            { id: 4, keyPath: 'underlyingData', newData: [] },
            { id: 4, keyPath: 'columns', newData: ['Name', 'Time Period', 'wait time', 'Status'] },

            { id: 5, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 5, keyPath: 'series.0.data', newData: incomingChartData?.missed_calls },
            { id: 5, keyPath: 'underlyingData', newData: incomingTableOutData },
            { id: 5, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },

            { id: 6, keyPath: 'options.xaxis.categories', newData: incomingChartData?.label },
            { id: 6, keyPath: 'series.0.data', newData: incomingChartData?.answered_calls },
            { id: 6, keyPath: 'series.1.data', newData: incomingChartData?.missed_calls },
            { id: 6, keyPath: 'underlyingData', newData: [] },
            { id: 6, keyPath: 'columns', newData: ['Name', 'Time Period', 'No. Calls', 'Status'] },
          ]
        );

        switch (params?.id) {
          case 'call-summary-report':
            setGraphsList(callSummaryReportUpdatedArray);
            break;
          case 'agent-performance-report':
            setGraphsList(AgentPerformanceReportUpdatedArray);
            break;
          case 'call-center-health-report':
            setGraphsList(CallCenterHealthReportUpdatedArray);
            break;
          case 'call-volume-analysis':
            setGraphsList(CallVolumeAnalysisReportUpdatedArray);
            break;
          case 'abandoned-call-metrics':
            setGraphsList(AbandonmentCallMetricsUpdatedArray);
            break;
          case 'service-level-metrics-report':
            setGraphsList(ServiceLevelMetricsReportUpdatedArray);
            break;
          default:
            break;
        }
      } catch (err) {
        alert(err.message || 'Failed to fetch data');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCallData();
  }, [filterUpdate?.dateRange, reportsPage]);

  const shouldShowFilter = () => {
    if (!isMobile) return false;
    return isFilterApplied.state;
  };

  return (
    <Layout
      title="comm voice"
      headerTitle="Analytic Reports"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/analytics-dashboard"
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
                    isViewExpandedType={isViewExpanded.type}
                  />
                </div>
                <div className="report__config__header__outer d-none">
                  <ReportConfigurationHeader />
                </div>

                <div className="main-body" key={`graph-${filterUpdate?.dateRange}`}>
                  <div className="main-body-analytics scroll__desktop bg-white shadow-1 rounded-bottom">
                    <div className={`row ${isViewExpanded.isExpanded === false ? '' : 'd-none'}`}>
                      {cardViewType === 'graph-view' && shouldShowFilter() === false && (
                        <GraphSection
                          filterKey={`graph-${refreshKey}-${filterUpdate?.dateRange}-${isViewExpanded.isExpanded}`}
                          graphsList={graphsList}
                          isLoading={isLoading}
                          page={reportsPage}
                          setPage={setReportsPage}
                          isFilterApplied={isFilterApplied}
                          setGraphsList={setGraphsList}
                          onChartExpanded={(data) => {
                            setIsViewExpanded({
                              isExpanded: true,
                              type: 'graph-view',
                              data,
                            });
                          }}
                        />
                      )}

                      {cardViewType === 'table-view' && shouldShowFilter() === false && (
                        <TabsSection
                          graphsList={graphsList}
                          isFilterApplied={isFilterApplied}
                          onChartExpanded={(data) => {
                            setIsViewExpanded({
                              isExpanded: true,
                              type: 'table-view',
                              data,
                            });
                          }}
                        />
                      )}

                      {isFilterApplied.state && (
                        <AnalyticsFilter
                          isFilterApplied={isFilterApplied}
                          setIsFilterApplied={setIsFilterApplied}
                          handleCloseFilter={handleCloseFilter}
                          handleUpdateFilter={handleUpdateFilter}
                          handleFilterAction={handleCloseFilter}
                        />
                      )}
                    </div>
                    <div className={`row ${isViewExpanded.isExpanded ? '' : 'd-none'}`}>
                      {isViewExpanded.type === 'graph-view' && (
                        <GraphSectionExpanded
                          graphsList={graphsList}
                          type={isViewExpanded?.data?.type}
                          isExpanded={isViewExpanded.isExpanded}
                          title={isViewExpanded?.data?.title}
                          options={isViewExpanded?.data?.options}
                          series={isViewExpanded?.data?.series}
                          activechartType={isViewExpanded?.data?.chartType}
                          isLoading={isLoading}
                          setGraphsList={setGraphsList}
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
                              type: 'graph-view',
                              data,
                            });
                          }}
                        />
                      )}

                      {isViewExpanded.type === 'table-view' && (
                        <TabSectionExpanded
                          title={isViewExpanded?.data?.title}
                          listData={isViewExpanded?.data?.filteredData}
                          cols={isViewExpanded?.data?.cols}
                          colKeys={isViewExpanded?.data?.colKeys}
                          activeType={isViewExpanded?.data?.chartType}
                          graphsList={graphsList}
                          isFilterApplied={isFilterApplied}
                          onChartMinimize={() => {
                            setIsViewExpanded({
                              isExpanded: false,
                              type: '',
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
                              type: 'table-view',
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

export default AnalyticsChartPage;
