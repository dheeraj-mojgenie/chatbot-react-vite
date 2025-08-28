/* eslint-disable indent */
/* eslint-disable max-len */
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';
import Selectbox from '../../Common/Selectbox';
import useStore from '../../../store';
import PrintCard from './PrintCard';
import CheckboxButton from '../../../../CommAdminCentre/components/tenant/CheckboxButton';
import '../../../../../styles/scss/pages/analytics-dashboard/analytics_dashboard.scss';
import '../../../../../styles/scss/pages/analytics-dashboard/analytics-print.scss';

// Enhanced Configuration constants
const PRINT_CONFIG = {
  // Layout configuration - adjusted for better fit
  DEFAULT_CHARTS_PER_PAGE: {
    portrait: {
      A4: 4,
      A3: 6,
      Letter: 4,
    },
    landscape: {
      A4: 4,
      A3: 6,
      Letter: 4,
    },
  },

  // Grid configuration - optimized
  GRID_LAYOUT: {
    portrait: {
      A4: { columns: 2, rows: 2 },
      A3: { columns: 2, rows: 3 },
      Letter: { columns: 2, rows: 2 },
    },
    landscape: {
      A4: { columns: 2, rows: 2 },
      A3: { columns: 3, rows: 2 },
      Letter: { columns: 2, rows: 2 },
    },
  },

  // Dimensions in mm
  PAGE_DIMENSIONS: {
    A4: { width: 210, height: 297 },
    A3: { width: 297, height: 420 },
    Letter: { width: 216, height: 279 },
  },

  // Margins - increased for better spacing
  MARGINS: {
    Default: '8mm',
    Minimum: '5mm',
  },

  // Conversion factor (mm to px at 96 DPI)
  MM_TO_PX: 3.78,

  // Spacing and gaps - reduced for more space
  GRID_GAP: 8, // px
  CHART_PADDING: 6, // px
  HEADER_HEIGHT: 40, // px - reduced
  CHART_BORDER: 1, // px

  // Chart height constraints - adjusted
  CHART_HEIGHT: {
    MIN: 280, // Reduced minimum
    DEFAULT: 320, // Reduced default
    MAX: 450, // Reduced maximum
    EXPANDED: 550, // Reduced expanded
  },

  // Scale factors - optimized for better fit
  SCALE_FACTORS: {
    'fit-to-page': {
      A4: 0.95,
      A3: 1.0,
      Letter: 0.95,
    },
    Default: {
      A4: 0.9,
      A3: 1.0,
      Letter: 0.9,
    },
    Custom: {
      A4: 0.85,
      A3: 1.05,
      Letter: 0.85,
    },
  },

  // Print preparation timing
  CHART_RENDER_DELAY: 2000, // ms - reduced for faster printing
  RESIZE_DELAY: 300, // ms
  TRANSITION_DELAY: 150, // ms
};

function PrintConfigureReact({
  show = false,
  onClose = () => {},
  chartOrder = [],
  chartConfig = {},
  getEffectiveFilters = () => {},
  expandedChartId = null,
  title = '',
}) {
  const { setIsPrint } = useStore();
  const printRef = useRef();
  const [selectedPages, setSelectedPages] = useState('All');
  const [printOrientation, setPrintOrientation] = useState('landscape');
  const [pageSize, setPageSize] = useState('A4');
  const [margins, setMargins] = useState('Default');
  const [scale, setScale] = useState('Default');
  const [backgroundGraphics, setBackgroundGraphics] = useState(true);
  const [isPrinting, setIsPrinting] = useState(false);
  const [forceUpdate, setForceUpdate] = useState(0);
  const [isPreparingPrint, setIsPreparingPrint] = useState(false);

  // Force re-render when print settings change
  useEffect(() => {
    setForceUpdate((prev) => prev + 1);
  }, [printOrientation, pageSize, margins, scale, backgroundGraphics]);

  const getChartsPerPage = useCallback(() => {
    if (expandedChartId) return 1;

    const orientationKey = printOrientation.toLowerCase();
    const sizeKey =
      pageSize in PRINT_CONFIG.DEFAULT_CHARTS_PER_PAGE[orientationKey] ? pageSize : 'A4';
    return PRINT_CONFIG.DEFAULT_CHARTS_PER_PAGE[orientationKey][sizeKey];
  }, [printOrientation, pageSize, expandedChartId]);

  const getGridConfiguration = useCallback(() => {
    if (expandedChartId) {
      return { columns: 1, rows: 1 };
    }

    const orientationKey = printOrientation.toLowerCase();
    const sizeKey = pageSize in PRINT_CONFIG.GRID_LAYOUT[orientationKey] ? pageSize : 'A4';
    return PRINT_CONFIG.GRID_LAYOUT[orientationKey][sizeKey];
  }, [printOrientation, pageSize, expandedChartId]);

  const getScaleFactor = useCallback(() => {
    const scaleConfig = PRINT_CONFIG.SCALE_FACTORS[scale] || PRINT_CONFIG.SCALE_FACTORS.Default;
    return scaleConfig[pageSize] || 0.9;
  }, [scale, pageSize]);

  // Enhanced dimension calculation
  const getChartContainerDimensions = useCallback(() => {
    const pageDims = PRINT_CONFIG.PAGE_DIMENSIONS[pageSize] || PRINT_CONFIG.PAGE_DIMENSIONS.A4;
    const isLandscape = printOrientation === 'landscape';
    const marginValue = margins === 'Minimum' ? 10 : 16; // mm
    const gridConfig = getGridConfiguration();
    const scaleFactor = getScaleFactor();

    // Calculate available dimensions in mm
    const pageWidth = isLandscape ? pageDims.height : pageDims.width;
    const pageHeight = isLandscape ? pageDims.width : pageDims.height;

    const availableWidth = pageWidth - marginValue * 2;
    const availableHeight = pageHeight - marginValue * 2;

    // Convert to pixels
    const availableWidthPx = availableWidth * PRINT_CONFIG.MM_TO_PX;
    const availableHeightPx = availableHeight * PRINT_CONFIG.MM_TO_PX - PRINT_CONFIG.HEADER_HEIGHT;

    // Calculate chart dimensions with proper spacing
    const totalGapWidth = PRINT_CONFIG.GRID_GAP * (gridConfig.columns - 1);
    const totalGapHeight = PRINT_CONFIG.GRID_GAP * (gridConfig.rows - 1);

    const chartWidth = (availableWidthPx - totalGapWidth) / gridConfig.columns;
    const chartHeight = (availableHeightPx - totalGapHeight) / gridConfig.rows;

    // Apply height constraints
    let finalHeight = chartHeight;
    if (expandedChartId) {
      finalHeight = Math.min(availableHeightPx - 20, PRINT_CONFIG.CHART_HEIGHT.EXPANDED);
    } else {
      finalHeight = Math.max(
        Math.min(chartHeight, PRINT_CONFIG.CHART_HEIGHT.DEFAULT),
        PRINT_CONFIG.CHART_HEIGHT.MIN
      );
    }

    return {
      width: Math.floor(chartWidth - PRINT_CONFIG.CHART_PADDING * 2),
      height: Math.floor(finalHeight - PRINT_CONFIG.CHART_PADDING * 2),
      containerWidth: Math.floor(availableWidthPx),
      containerHeight: Math.floor(availableHeightPx),
      scaleFactor,
      chartWidth: Math.floor(chartWidth),
      chartHeight: Math.floor(finalHeight),
    };
  }, [printOrientation, pageSize, margins, getGridConfiguration, getScaleFactor, expandedChartId]);

  const chunkArray = useCallback((array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }, []);

  const currentFilteredCharts = React.useMemo(
    () => chartOrder.filter((chartId) => chartConfig[chartId]),
    [chartOrder, chartConfig]
  );

  const currentChartsPerPage = React.useMemo(() => getChartsPerPage(), [getChartsPerPage]);

  const currentChartPages = React.useMemo(
    () => chunkArray(currentFilteredCharts, currentChartsPerPage),
    [currentFilteredCharts, currentChartsPerPage, chunkArray]
  );

  const handleSelectboxChange = (setter) => (selectedValue) => {
    const value =
      typeof selectedValue === 'string' ? selectedValue : selectedValue?.value || selectedValue;
    setter(value);
  };

  // Enhanced chart preparation function
  const prepareChartsForPrint = useCallback(async () => {
    if (!printRef.current) return;

    setIsPreparingPrint(true);

    // Wait for DOM to be ready
    await new Promise((resolve) => {
      setTimeout(resolve, 200);
    });

    // Get all chart elements with more specific selectors
    const chartElements = printRef.current.querySelectorAll(
      '.apexcharts-canvas, .recharts-wrapper, canvas, .chart-container, .apexcharts-svg, .recharts-surface, .apexcharts-inner'
    );

    // Force resize all charts with better timing
    const resizeCharts = async () => {
      chartElements.forEach((element) => {
        if (element) {
          // Dispatch resize event
          if (element.dispatchEvent) {
            element.dispatchEvent(new Event('resize', { bubbles: true }));
          }

          // Force redraw for ApexCharts
          if (window.ApexCharts && element.closest('.apexcharts-canvas')) {
            const chartId = element.getAttribute('data-chart-id');
            if (chartId) {
              try {
                window.ApexCharts.exec(chartId, 'windowResize');
                window.ApexCharts.exec(chartId, 'updateOptions', {}, false, true);
              } catch (e) {
                console.warn('ApexCharts resize failed:', e);
              }
            }
          }

          // Force Recharts resize
          if (element.classList.contains('recharts-wrapper')) {
            try {
              const resizeObserver = new ResizeObserver(() => {});
              resizeObserver.observe(element);
              setTimeout(() => resizeObserver.disconnect(), 50);
            } catch (e) {
              console.warn('Recharts resize failed:', e);
            }
          }
        }
      });
    };

    // Multiple resize cycles for better chart rendering
    await resizeCharts();
    await new Promise((resolve) => {
      setTimeout(() => resolve(), PRINT_CONFIG.RESIZE_DELAY);
    });
    await resizeCharts();
    await new Promise((resolve) => {
      setTimeout(() => resolve(), PRINT_CONFIG.RESIZE_DELAY);
    });
    await resizeCharts();

    // Final wait for charts to fully render
    await new Promise((resolve) => {
      setTimeout(resolve, PRINT_CONFIG.CHART_RENDER_DELAY);
    });

    setIsPreparingPrint(false);
  }, []);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Analytics-Dashboard-${title}-${printOrientation}-${pageSize}`,
    onBeforeGetContent: useCallback(async () => {
      setIsPrinting(true);

      if (!printRef.current) {
        throw new Error('Print reference not available');
      }

      // Prepare charts for printing
      await prepareChartsForPrint();

      return printRef.current;
    }, [prepareChartsForPrint]),

    onAfterPrint: useCallback(() => {
      setIsPrinting(false);
      setIsPreparingPrint(false);
    }, []),

    onPrintError: useCallback(() => {
      setIsPrinting(false);
      setIsPreparingPrint(false);
      alert('Print failed. Please try again.');
    }, []),

    removeAfterPrint: false,

    pageStyle: (() => {
      const page = PRINT_CONFIG.PAGE_DIMENSIONS[pageSize] || PRINT_CONFIG.PAGE_DIMENSIONS.A4;
      const isLandscape = printOrientation === 'landscape';
      const margin = PRINT_CONFIG.MARGINS[margins] || PRINT_CONFIG.MARGINS.Default;
      const gridConfig = getGridConfiguration();
      const dimensions = getChartContainerDimensions();

      return `
        @page {
          size: ${
            isLandscape ? `${page.height}mm ${page.width}mm` : `${page.width}mm ${page.height}mm`
          };
          margin: ${margin};
        }

        @media print {
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            font-size: 11px !important;
            line-height: 1.2 !important;
          }

          * {
            box-sizing: border-box !important;
          }

          .print-page {
            width: 100% !important;
            height: 100vh !important;
            page-break-after: always !important;
            page-break-inside: avoid !important;
            display: flex !important;
            flex-direction: column !important;
            background: white !important;
            position: relative !important;
            overflow: visible !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          .print-page:last-child {
            page-break-after: avoid !important;
          }

          .print-header {
            height: ${PRINT_CONFIG.HEADER_HEIGHT}px !important;
            flex-shrink: 0 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            margin-bottom: 8px !important;
            padding: 0 5px !important;
          }

          .print-header h4 {
            font-size: 14px !important;
            font-weight: 600 !important;
            margin: 0 !important;
            text-align: center !important;
          }

          .print-content {
            flex: 1 !important;
            display: flex !important;
            flex-direction: column !important;
            height: calc(100vh - ${PRINT_CONFIG.HEADER_HEIGHT + 16}px) !important;
            overflow: visible !important;
          }

          .print-grid {
            display: grid !important;
            grid-template-columns: repeat(${gridConfig.columns}, 1fr) !important;
            grid-template-rows: repeat(${gridConfig.rows}, 1fr) !important;
            gap: ${PRINT_CONFIG.GRID_GAP}px !important;
            width: 100% !important;
            height: 100% !important;
            flex: 1 !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          .print-chart-container {
            display: flex !important;
            flex-direction: column !important;
            height: 100% !important;
            width: 100% !important;
            position: relative !important;
            overflow: visible !important;
            min-height: ${PRINT_CONFIG.CHART_HEIGHT.MIN}px !important;
          }

          .analytics__print__item {
            border: ${PRINT_CONFIG.CHART_BORDER}px solid #e0e0e0 !important;
            background: ${backgroundGraphics ? '#fff' : 'transparent'} !important;
            padding: ${PRINT_CONFIG.CHART_PADDING}px !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important;
            align-items: stretch !important;
            height: 100% !important;
            width: 100% !important;
            box-sizing: border-box !important;
            overflow: visible !important;
            page-break-inside: avoid !important;
            border-radius: 4px !important;
          }

          .chart-container {
            width: 100% !important;
            height: 100% !important;
            flex: 1 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            overflow: visible !important;
            min-height: ${dimensions.height}px !important;
          }

          .chart-container > * {
            max-width: 100% !important;
            width: 100% !important;
            height: auto !important;
            flex: 1 !important;
          }

          /* ApexCharts specific styles */
          .apexcharts-canvas,
          .apexcharts-svg,
          .apexcharts-inner {
            width: 100% !important;
            height: 100% !important;
            max-width: 100% !important;
            min-height: ${Math.floor(dimensions.height * 0.9)}px !important;
            max-height: ${dimensions.height}px !important;
          }

          .apexcharts-canvas svg {
            width: 100% !important;
            height: 100% !important;
            max-width: 100% !important;
            min-height: ${Math.floor(dimensions.height * 0.9)}px !important;
          }

          /* Recharts specific styles */
          .recharts-wrapper,
          .recharts-surface {
            width: 100% !important;
            height: 100% !important;
            max-width: 100% !important;
            min-height: ${Math.floor(dimensions.height * 0.9)}px !important;
            max-height: ${dimensions.height}px !important;
          }

          .recharts-wrapper .recharts-surface {
            width: 100% !important;
            height: 100% !important;
          }

          /* Canvas elements */
          canvas {
            width: 100% !important;
            height: 100% !important;
            max-width: 100% !important;
            min-height: ${Math.floor(dimensions.height * 0.9)}px !important;
            max-height: ${dimensions.height}px !important;
            object-fit: contain !important;
          }

          /* Chart titles and legends */
          .chart-title,
          .apexcharts-title-text,
          .recharts-legend-wrapper {
            font-size: 10px !important;
            font-weight: 600 !important;
            color: #333 !important;
            text-align: center !important;
          }

          .apexcharts-legend {
            font-size: 9px !important;
          }

          .recharts-legend-item-text {
            font-size: 9px !important;
          }

          /* Hide scroll bars */
          ::-webkit-scrollbar {
            display: none !important;
          }

          /* Ensure proper text rendering */
          text, tspan {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            font-size: 9px !important;
          }

          /* Force visibility */
          .apexcharts-svg * {
            visibility: visible !important;
          }

          .recharts-surface * {
            visibility: visible !important;
          }
        }
      `;
    })(),
  });

  const handleClose = () => {
    setIsPrint(false);
    onClose();
  };

  const handlePrintClick = useCallback(async () => {
    try {
      if (!printRef.current) {
        alert('Print content is not ready. Please try again.');
        return;
      }
      if (chartOrder.length === 0) {
        alert('No charts available for printing.');
        return;
      }

      await handlePrint();
    } catch (error) {
      console.error('Print error:', error);
      setIsPrinting(false);
      setIsPreparingPrint(false);
      alert('Print failed. Please try again.');
    }
  }, [handlePrint, chartOrder.length]);

  const getPreviewGridStyles = useCallback(() => {
    const gridConfig = getGridConfiguration();

    return {
      display: 'grid',
      gridTemplateColumns: `repeat(${gridConfig.columns}, 1fr)`,
      gridTemplateRows: `repeat(${gridConfig.rows}, 1fr)`,
      gap: `${PRINT_CONFIG.GRID_GAP}px`,
      width: '100%',
      height: '100%',
    };
  }, [getGridConfiguration]);

  if (!show) return null;

  const isProcessing = isPrinting || isPreparingPrint;

  return (
    <div className="main__wrapper__inner" key={`print-config-${forceUpdate}`}>
      <div className="analytics__print__outer pb-0">
        <div className="bg-white shadow-1 rounded analytics__print__header p-3 d-flex align-items-center gap-3">
          <button
            type="button"
            className="analytics__print__back__button d-block rounded-2 d-flex align-items-center justify-content-center"
            style={{ border: 'none' }}
            onClick={handleClose}
            disabled={isProcessing}
          >
            <img src="/analytics__images/left__back__button.svg" alt="Back" />
          </button>
          <h4 className="fs-14px fw-500 m-0">Print</h4>
        </div>

        <div className="analytics__print__background">
          <div className="row">
            <div className="col-lg-9 pe-lg-0">
              <div
                className="p-3 pe-lg-0 scroll-custom analytics__print__inner"
                style={{ maxHeight: '100vh', overflow: 'auto' }}
              >
                <div ref={printRef}>
                  {currentChartPages.map((pageCharts, pageIndex) => (
                    <div
                      key={`page-${pageIndex}`}
                      className="print-page"
                      style={{
                        backgroundColor: '#ffffff',
                        padding: margins === 'Minimum' ? '8px' : '12px',
                        minHeight: '85vh',
                        border: '1px solid #e0e0e0',
                        marginBottom: '20px',
                      }}
                    >
                      <div className="print-header">
                        <h4 className="fs-15px fw-bolder mb-2">{title}</h4>
                      </div>

                      <div className="print-content">
                        <div className="print-grid" style={getPreviewGridStyles()}>
                          {pageCharts.map((chartId, chartIndex) => (
                            <div
                              key={`${chartId}-${pageIndex}-${chartIndex}`}
                              className="print-chart-container"
                            >
                              <div className="analytics__print__item rounded">
                                <div className="chart-container">
                                  <PrintCard
                                    chartkey={`${chartId}-${forceUpdate}`}
                                    chartConfig={chartConfig[chartId]}
                                    filters={getEffectiveFilters(chartId)}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-3">
              <div className="bg-white analytic__print__config__outer">
                <h4 className="fs-14px fw-500 m-0 analytic__print__config__header p-3">
                  Configure
                </h4>

                <ul className="p-3 configure__list__items__wrap px-4">
                  {[
                    {
                      label: 'Pages',
                      value: selectedPages,
                      options: [
                        { id: 1, label: 'All', value: 'All' },
                        { id: 2, label: 'Current Page', value: 'Current' },
                      ],
                      setter: setSelectedPages,
                    },
                    {
                      label: 'Orientation',
                      value: printOrientation,
                      options: [
                        { id: 1, label: 'Portrait', value: 'portrait' },
                        { id: 2, label: 'Landscape', value: 'landscape' },
                      ],
                      setter: setPrintOrientation,
                    },
                    {
                      label: 'Paper size',
                      value: pageSize,
                      options: [
                        { id: 1, label: 'A4 (210 × 297 mm)', value: 'A4' },
                        { id: 2, label: 'A3 (297 × 420 mm)', value: 'A3' },
                        { id: 3, label: 'Letter (8.5 × 11 in)', value: 'Letter' },
                      ],
                      setter: setPageSize,
                    },
                    {
                      label: 'Margins',
                      value: margins,
                      options: [
                        { id: 1, label: 'Default', value: 'Default' },
                        { id: 2, label: 'Minimum', value: 'Minimum' },
                      ],
                      setter: setMargins,
                    },
                    {
                      label: 'Scale',
                      value: scale,
                      options: [
                        { id: 1, label: 'Default', value: 'Default' },
                        { id: 2, label: 'Fit to page', value: 'fit-to-page' },
                        { id: 3, label: 'Custom', value: 'Custom' },
                      ],
                      setter: setScale,
                    },
                  ].map(({ label, value, options, setter }, idx) => (
                    <li
                      key={label + idx}
                      className="d-flex align-items-center configure__list__items mb-3"
                    >
                      <label className="fs-13px">{label}</label>
                      <div className="configure__list__select">
                        <Selectbox
                          options={options}
                          selected={value}
                          onSelect={handleSelectboxChange(setter)}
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
                        onChange={(e) => setBackgroundGraphics(e.target.checked)}
                        checked={backgroundGraphics}
                        disabled={isProcessing}
                      />
                    </div>
                  </li>
                </ul>

                <div className="px-3 py-4 d-flex gap-3 align-items-center">
                  <button
                    type="button"
                    className="btn bg-black fw-medium fs-14px text-white px-3 py-12px d-flex align-items-center gap-2"
                    onClick={handlePrintClick}
                    disabled={isProcessing || chartOrder.length === 0}
                  >
                    {isProcessing && (
                      <div className="spinner-border spinner-border-sm" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    )}
                    {(() => {
                      if (isPreparingPrint) return 'Preparing...';
                      if (isPrinting) return 'Printing...';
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
    </div>
  );
}

export default PrintConfigureReact;
