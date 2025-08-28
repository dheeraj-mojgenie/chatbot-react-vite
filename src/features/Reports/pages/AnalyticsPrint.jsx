/* eslint-disable indent */
/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import '../../../styles/scss/pages/analytics-dashboard/analytics_dashboard.scss';
import '../../../styles/scss/pages/analytics-dashboard/analytics-print.scss';
import Selectbox from '../components/Selectbox';
import CheckboxButton from '../components/CheckboxButton';
import useStore from '../store';
import {
  ListAverageWaitingTimeReport,
  ListPaginatedCombinedReport,
} from '../../../common/api-collection/Telephony/Reports/CallReport';
import {
  AbandonmentCallMetricsGraphs,
  AgentPerformanceReportGraphs,
  CallCenterHealthReportGraphs,
  CallReportsList,
  CallSummaryReportGraphs,
  CallVolumeAnalysisReportGraphs,
  ServiceLevelMetricsReportGraphs,
} from '../data/chart-data';
import PrintCard from '../components/PrintCard';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';

const PRINT_CONFIG = {
  CHARTS_PER_PAGE: {
    portrait: { A4: 6, A3: 8, Letter: 6 },
    landscape: { A4: 6, A3: 9, Letter: 6 },
  },
  PAGE_DIMENSIONS: {
    A4: { width: 210, height: 297 },
    A3: { width: 297, height: 420 },
    Letter: { width: 216, height: 279 },
  },
  MARGINS: { Default: '10mm', Minimum: '5mm' },
  MM_TO_PX: 3.78,
  GRID_GAP: 10,
  CHART_PADDING: 12,
  HEADER_HEIGHT: 30,
  CHART_HEIGHT: { MIN: 280, DEFAULT: 320, MAX: 450, EXPANDED: 550 },
  DELAYS: { RENDER: 1000, SCREENSHOT: 500 },
  MOBILE_BREAKPOINT: 768,
  TABLET_BREAKPOINT: 1024,
};

function AnalyticsPrint({ show = false, onClose = () => {} }) {
  const printContentRef = useRef();
  const hiddenPrintPreviewRef = useRef();
  const previewRef = useRef();

  const { setIsPrint, showPrintPageUrl, filterUpdate } = useStore();
  const [graphsList, setGraphsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= PRINT_CONFIG.MOBILE_BREAKPOINT);
  const [settings, setSettings] = useState({
    selectedPages: { id: 1, label: 'All', value: 'All' },
    printOrientation: { id: 1, label: 'Portrait', value: 'portrait' },
    pageSize: { id: 1, label: 'A4', value: 'A4' },
    margins: { id: 1, label: 'Default', value: 'Default' },
    scale: { id: 1, label: 'Default', value: 'Default' },
    backgroundGraphics: true,
  });
  const [status, setStatus] = useState({
    isPrinting: false,
    isPreparing: false,
    forceUpdate: 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= PRINT_CONFIG.MOBILE_BREAKPOINT);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleClose = useCallback(() => {
    setIsPrint(false);
    onClose();
  }, [setIsPrint, onClose]);

  const isProcessing = useMemo(
    () => status.isPrinting || status.isPreparing,
    [status.isPrinting, status.isPreparing]
  );

  const printPageDimensions = useMemo(() => {
    const { pageSize, printOrientation, margins } = settings;
    const dimensions = PRINT_CONFIG.PAGE_DIMENSIONS[pageSize.value];
    const isPortrait = printOrientation.value === 'portrait';
    const marginValue = margins.value === 'Minimum' ? 5 : 10;
    const width = isPortrait ? dimensions.width : dimensions.height;
    const height = isPortrait ? dimensions.height : dimensions.width;
    return {
      pageWidth: (width - marginValue * 2) * PRINT_CONFIG.MM_TO_PX,
      pageHeight: (height - marginValue * 2) * PRINT_CONFIG.MM_TO_PX,
      actualWidth: width * PRINT_CONFIG.MM_TO_PX,
      actualHeight: height * PRINT_CONFIG.MM_TO_PX,
      marginPx: marginValue * PRINT_CONFIG.MM_TO_PX,
    };
  }, [settings]);

  const printLayout = useMemo(() => {
    const isPortrait = settings.printOrientation.value === 'portrait';
    const chartsPerPage =
      PRINT_CONFIG.CHARTS_PER_PAGE[settings.printOrientation.value][settings.pageSize.value];

    // For portrait: 2 columns, for landscape: 3 columns
    const chartsPerRow = isPortrait ? 2 : 3;
    const rowsPerPage = Math.ceil(chartsPerPage / chartsPerRow);

    const chartWidth =
      printPageDimensions.pageWidth / chartsPerRow -
      (PRINT_CONFIG.GRID_GAP * (chartsPerRow - 1)) / chartsPerRow;

    const chartHeight =
      (printPageDimensions.pageHeight - PRINT_CONFIG.HEADER_HEIGHT) / rowsPerPage -
      (PRINT_CONFIG.GRID_GAP * (rowsPerPage - 1)) / rowsPerPage;

    return {
      chartsPerRow,
      chartsPerPage,
      rowsPerPage,
      chartWidth,
      chartHeight,
      gridTemplateColumns: `repeat(${chartsPerRow}, 1fr)`,
    };
  }, [settings, printPageDimensions]);

  const screenLayout = useMemo(() => {
    const isPortrait = settings.printOrientation.value === 'portrait';
    const isTablet =
      window.innerWidth <= PRINT_CONFIG.TABLET_BREAKPOINT &&
      window.innerWidth > PRINT_CONFIG.MOBILE_BREAKPOINT;
    let chartsPerRow;
    let chartWidth;
    let gridTemplateColumns;
    if (isMobile) {
      chartsPerRow = 1;
      chartWidth = '100%';
      gridTemplateColumns = '1fr';
    } else if (isTablet) {
      chartsPerRow = 2;
      chartWidth = 'calc(50% - 0.5rem)';
      gridTemplateColumns = isPortrait ? 'repeat(1, 1fr)' : 'repeat(2, 1fr)';
    } else {
      chartsPerRow = isPortrait ? 2 : 3;
      chartWidth = isPortrait ? 'calc(50% - 0.5rem)' : 'calc(33.333% - 0.67rem)';
      gridTemplateColumns = isPortrait ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)';
    }
    return {
      chartsPerRow,
      chartWidth,
      gridTemplateColumns,
    };
  }, [settings.printOrientation.value, isMobile]);

  const settingsOptions = useMemo(
    () => [
      {
        label: 'Pages',
        key: 'selectedPages',
        options: [
          { id: 1, label: 'All', value: 'All' },
          { id: 2, label: 'Current Page', value: 'Current' },
        ],
      },
      {
        label: 'Priority',
        key: 'printOrientation',
        options: [
          { id: 1, label: 'Portrait', value: 'portrait' },
          { id: 2, label: 'Landscape', value: 'landscape' },
        ],
      },
      {
        label: 'Paper size',
        key: 'pageSize',
        options: [
          { id: 1, label: 'A4', value: 'A4' },
          { id: 2, label: 'A3 ', value: 'A3' },
          { id: 3, label: 'Letter', value: 'Letter' },
        ],
      },
      {
        label: 'Margins',
        key: 'margins',
        options: [
          { id: 1, label: 'Default', value: 'Default' },
          { id: 2, label: 'Minimum', value: 'Minimum' },
        ],
      },
      {
        label: 'Scale',
        key: 'scale',
        options: [
          { id: 1, label: 'Default', value: 'Default' },
          { id: 2, label: 'Fit to page', value: 'fit-to-page' },
          { id: 3, label: 'Custom', value: 'Custom' },
        ],
      },
    ],
    []
  );

  const updateSetting = useCallback((key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setStatus((prev) => ({ ...prev, forceUpdate: prev.forceUpdate + 1 }));
  }, []);

  const getReportNameByUrl = (url) => {
    const report = CallReportsList?.find((item) => item.url === url);
    return report ? report.name : null;
  };

  const chartPages = useMemo(() => {
    if (!graphsList.length) return [];
    const pages = [];
    const { chartsPerPage } = printLayout;
    for (let i = 0; i < graphsList.length; i += chartsPerPage) {
      pages.push(graphsList.slice(i, i + chartsPerPage));
    }
    return pages;
  }, [graphsList, printLayout.chartsPerPage]);

  const handlePrint = async () => {
    if (!hiddenPrintPreviewRef.current) return;
    setStatus({ isPrinting: true, isPreparing: true, forceUpdate: status.forceUpdate });
    try {
      await new Promise((resolve) => {
        setTimeout(resolve, PRINT_CONFIG.DELAYS.RENDER);
      });
      const pages = hiddenPrintPreviewRef.current.children;
      const canvases = await Promise.all(
        Array.from(pages).map((page) =>
          html2canvas(page, {
            scale: 1.5,
            backgroundColor: '#ffffff',
            useCORS: true,
            logging: false,
            removeContainer: true,
            width: printPageDimensions.pageWidth,
            height: printPageDimensions.pageHeight,
            windowWidth: printPageDimensions.pageWidth,
            windowHeight: printPageDimensions.pageHeight,
          })
        )
      );
      const printFrame = document.createElement('iframe');
      printFrame.style.position = 'fixed';
      printFrame.style.right = '0';
      printFrame.style.bottom = '0';
      printFrame.style.width = '0';
      printFrame.style.height = '0';
      printFrame.style.border = '0';
      document.body.appendChild(printFrame);
      const printDoc = printFrame.contentWindow.document;
      printDoc.open();
      const imagesHtml = canvases
        .map(
          (canvas, index) =>
            `<img src="${canvas.toDataURL('image/png', 0.99)}" alt="Print Content Page ${
              index + 1
            }" style="width: 100%; height: auto; max-width: 100%; page-break-after: ${
              index < canvases.length - 1 ? 'always' : 'avoid'
            }; display: block;" />`
        )
        .join('');

      printDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${getReportNameByUrl(showPrintPageUrl)}</title>
          <style>
            @page {
              size: ${settings.pageSize.value} ${settings.printOrientation.value};
              margin: ${settings.margins.value === 'Minimum' ? '5mm' : '10mm'};
            }
            body {
              margin: 0;
              padding: 0;
              font-family: Arial, sans-serif;
            }
            img {
              width: 100%;
              height: auto;
              max-width: 100%;
              display: block;
            }
            @media print {
              body { -webkit-print-color-adjust: exact; }
              img { 
                max-height: 100vh; 
                object-fit: contain;
              }
            }
          </style>
        </head>
        <body>
          ${imagesHtml}
        </body>
      </html>
    `);
      printDoc.close();

      printFrame.onload = () => {
        setTimeout(() => {
          printFrame.contentWindow.focus();
          printFrame.contentWindow.print();
          document.body.removeChild(printFrame);
        }, 500);
      };
    } catch (error) {
      // console.error('Print error:', error);
    } finally {
      setStatus({ isPrinting: false, isPreparing: false, forceUpdate: status.forceUpdate });
    }
  };

  const transformArrayToObject = useCallback((data) => {
    if (!data || data.length === 0) return {};
    const keys = Object.keys(data[0]).filter((key) => key !== 'total');
    const result = {};
    keys.forEach((key) => {
      result[key] = data.map((item) => item[key]);
    });
    return result;
  }, []);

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

  useEffect(() => {
    if (!show) return;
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
          perPage
        ).then((response) => response);

        const AverageWaitTime = await ListAverageWaitingTimeReport(
          search,
          type,
          dateRange,
          period,
          perPage
        ).then((response) => response);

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

        switch (showPrintPageUrl) {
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
        // console.error('Failed to fetch data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCallData();
  }, [show, filterUpdate?.dateRange, showPrintPageUrl]);

  if (!show) return null;

  return (
    <div className="main__wrapper__inner pt-0">
      <div className="analytics__print__outer pb-0">
        <div
          className="bg-white shadow-1 rounded analytics__print__header p-3 d-flex align-items-center gap-3"
          style={
            isMobile
              ? {
                  padding: '0.75rem',
                  '& h4': {
                    fontSize: '0.875rem',
                    lineHeight: 1.4,
                  },
                }
              : {}
          }
        >
          <button
            type="button"
            className="d-block rounded-2 d-flex align-items-center justify-content-center"
            style={{
              width: '30px',
              height: '30px',
              backgroundColor: isMobile ? 'transparent' : '#E6E8F6',
              transition: 'all ease 0.5s',
              border: 'none',
              ...(isMobile && { color: 'black' }),
            }}
            onClick={handleClose}
            disabled={isProcessing}
          >
            <img src="/analytics__images/left__back__button.svg" alt="" />
          </button>
          <h4 className="fs-14px fw-500 m-0">Print</h4>
        </div>
        <div className="analytics__print__background">
          <div className="row">
            <div className={`${isMobile ? 'col-12' : 'col-lg-9'} pe-lg-0`}>
              <div
                className="p-3 pe-lg-0 scroll-custom analytics__print__inner"
                ref={previewRef}
                style={{
                  maxHeight: '100vh',
                  overflow: 'auto',
                  ...(isMobile && {
                    padding: '1rem',
                    '& .d-flex.justify-content-center.align-items-center': {
                      padding: '2rem 1rem',
                      '& .spinner-border': {
                        width: '2rem',
                        height: '2rem',
                      },
                    },
                  }),
                  scrollBehavior: 'smooth',
                }}
              >
                {/* Screen Preview */}
                <div
                  ref={printContentRef}
                  className="analytics__print__mobile-fix"
                  key={`screen-preview-${settings.margins.value}-${isMobile}-${settings.printOrientation.value}`}
                  style={{
                    backgroundColor: '#ffffff',
                    padding: settings.margins.value === 'Minimum' ? '2mm' : '5mm',
                    minHeight: '85vh',
                    width: '100%',
                    maxWidth: '100%',
                    overflow: 'visible',
                    ...(isMobile && {
                      padding: '1rem',
                      minHeight: 'auto',
                      WebkitOverflowScrolling: 'touch',
                    }),
                  }}
                >
                  <div id="analytic-graph-section">
                    <h4
                      className="fs-15px fw-bolder mb-4"
                      style={{
                        fontSize: isMobile ? '1rem' : '1.15385rem',
                        fontWeight: '600',
                        wordBreak: 'break-word',
                      }}
                    >
                      {getReportNameByUrl(showPrintPageUrl)}
                    </h4>

                    <div
                      key={`screen-graph-${settings.printOrientation.value}-${isMobile}-${settings.printOrientation.value}`}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: screenLayout.gridTemplateColumns,
                        gap: (() => {
                          if (isMobile) return '1rem';
                          if (settings.margins.value === 'Minimum') return '0.5rem';
                          return '1rem';
                        })(),
                        width: '100%',
                        alignItems: 'start',
                        ...(isMobile && {
                          gridAutoFlow: 'row',
                          gridAutoRows: 'max-content',
                        }),
                      }}
                    >
                      {isLoading && (
                        <div
                          className="d-flex justify-content-center align-items-center mb-5"
                          style={{
                            width: '100%',
                            marginTop: '5rem',
                            gridColumn: '1 / -1',
                          }}
                        >
                          <SpinningLoader />
                        </div>
                      )}
                      {!isLoading &&
                        graphsList?.map((e, index) => (
                          <div
                            key={`screen-chart-${e.id}-${filterUpdate?.type}-${index}-${settings.printOrientation.value}`}
                            className="print-chart-container"
                            style={{
                              width: '100%',
                              maxWidth: '100%',
                              overflow: 'visible',
                              breakInside: 'avoid',
                              pageBreakInside: 'avoid',
                              ...(isMobile && {
                                marginBottom: '1.5rem',
                                width: '100%',
                                maxWidth: '100%',
                                overflow: 'hidden',
                              }),
                            }}
                          >
                            <PrintCard
                              chartKey={`screen-chart-${e.id}-${filterUpdate?.type}-${index}-${settings.printOrientation.value}`}
                              title={e.title}
                              chartType={e.chartType}
                              options={e.options}
                              series={e.series}
                              timePeriod={filterUpdate?.type}
                            />
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 mb-2">
              <div className="bg-white analytic__print__config__outer bg-white">
                <h4 className="fs-14px fw-500 m-0 analytic__print__config__header p-3">
                  Configure
                </h4>
                <ul className="p-3 configure__list__items__wrap px-4">
                  {settingsOptions?.map(({ label, key, options }) => (
                    <li key={key} className="d-flex align-items-center configure__list__items mb-3">
                      <label className="fs-13px">{label}</label>
                      <div className="configure__list__select">
                        <Selectbox
                          options={options}
                          selected={settings[key]}
                          onSelect={(val) => updateSetting(key, val)}
                          disabled={isProcessing}
                        />
                      </div>
                    </li>
                  ))}

                  <li className="d-flex align-items-center configure__list__items mb-3 mt-4">
                    <label className="fs-13px">Options</label>
                    <div className="configure__list__select">
                      <CheckboxButton
                        title="Background graphics"
                        id="configure__list_checkbox"
                        onChange={(e) => updateSetting('backgroundGraphics', e.target.checked)}
                        checked={settings?.backgroundGraphics}
                        disabled={isProcessing}
                      />
                    </div>
                  </li>
                </ul>

                <div className="px-3 py-4 d-flex gap-3 align-items-center">
                  <button
                    type="button"
                    className="btn bg-black fw-medium fs-14px text-white px-3 py-12px d-flex align-items-center gap-2"
                    onClick={handlePrint}
                    disabled={isProcessing || isLoading}
                  >
                    {status.isPreparing && (
                      <div className="spinner-border spinner-border-sm" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    )}
                    {(() => {
                      if (status.isPreparing) return 'Preparing...';
                      if (status.isPrinting) return 'Printing...';
                      if (isLoading) return 'Loading...';
                      return 'Print';
                    })()}
                  </button>
                  <button
                    type="button"
                    className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                    onClick={handleClose}
                    disabled={isProcessing}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Print Preview - Exact print layout */}
      <div
        ref={hiddenPrintPreviewRef}
        style={{
          position: 'absolute',
          left: '-9999px',
          top: '-9999px',
          backgroundColor: '#ffffff',
          width: `${printPageDimensions.pageWidth}px`,
          height: `${printPageDimensions.pageHeight}px`,
          overflow: 'hidden',
          padding: 0,
          boxSizing: 'border-box',
        }}
      >
        {chartPages?.map((pageCharts, pageIndex) => (
          <div
            key={`hidden-page-${pageIndex}-${settings.printOrientation.value}`}
            style={{
              width: '100%',
              height: `${printPageDimensions.pageHeight}px`,
              padding: `${printPageDimensions.marginPx / 2}px`,
              pageBreakAfter: pageIndex < chartPages.length - 1 ? 'always' : 'avoid',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
              overflow: 'hidden',
              position: 'relative',
              marginBottom: pageIndex < chartPages.length - 1 ? '0' : '0',
            }}
          >
            <div
              style={{
                height: `${PRINT_CONFIG.HEADER_HEIGHT}px`,
                flexShrink: 0,
              }}
            >
              <h2
                style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  margin: '0 0 6px 0',
                  lineHeight: '1.2',
                }}
              >
                {getReportNameByUrl(showPrintPageUrl)}
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${printLayout.chartsPerRow}, 1fr)`,
                gridTemplateRows: `repeat(${printLayout.rowsPerPage}, 1fr)`,
                gap: '12px',
                overflow: 'hidden',
                boxSizing: 'border-box',
              }}
            >
              {pageCharts?.map((chart, chartIndex) => (
                <div
                  key={`hidden-${chart.id}-${pageIndex}-${chartIndex}`}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e0e0e0',
                    borderRadius: '4px',
                    padding: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    minHeight: 0,
                    boxSizing: 'border-box',
                    width: '100%',
                    height: '100%',
                  }}
                >
                  <PrintCard
                    chartKey={`hidden-${chart.id}-${status.forceUpdate}`}
                    title={chart.title}
                    chartType={chart.chartType}
                    options={chart.options}
                    series={chart.series}
                    timePeriod={filterUpdate?.type}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnalyticsPrint;
