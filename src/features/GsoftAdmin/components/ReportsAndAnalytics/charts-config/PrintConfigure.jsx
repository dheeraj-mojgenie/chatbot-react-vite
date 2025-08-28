import React, { useRef, useState, useCallback, useEffect } from 'react';
import html2canvas from 'html2canvas';
import Selectbox from '../../Common/Selectbox';
import useStore from '../../../store';
import PrintCard from './PrintCard';
import CheckboxButton from '../../../../CommAdminCentre/components/tenant/CheckboxButton';
import '../../../../../styles/scss/pages/analytics-dashboard/analytics_dashboard.scss';
import '../../../../../styles/scss/pages/analytics-dashboard/analytics-print.scss';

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
  HEADER_HEIGHT: 40,
  CHART_HEIGHT: { MIN: 280, DEFAULT: 320, MAX: 450, EXPANDED: 550 },
  DELAYS: { RENDER: 100, SCREENSHOT: 200 },
  PRINT_DPI: 96,
  MM_TO_PRINT_PX: 96 / 25.4,
};

function PrintConfigure({
  show = false,
  onClose = () => {},
  title = '',
  chartOrder = [],
  chartConfig = {},
  getEffectiveFilters = () => {},
}) {
  const { setIsPrint } = useStore();
  const printContentRef = useRef();
  const previewRef = useRef();
  const hiddenPrintRef = useRef();

  const [settings, setSettings] = useState({
    selectedPages: { id: 1, label: 'All', value: 'All' },
    printOrientation: { id: 2, label: 'Landscape', value: 'landscape' },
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

  // Move isMobile state to the top with other state declarations
  const [isMobile, setIsMobile] = useState(false);

  // Move useEffect to the top with other hooks
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile(); // Initial check
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const isProcessing = status.isPrinting || status.isPreparing;
  const currentFilteredCharts = chartOrder.filter((chartId) => chartConfig[chartId]);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setStatus((prev) => ({ ...prev, forceUpdate: prev.forceUpdate + 1 }));
  };

  const getChartsPerPage = () => {
    const orientation = settings.printOrientation.value;
    const size = settings.pageSize.value;
    const chartsConfig = {
      portrait: {
        A4: 4, // 2x2 grid
        A3: 6, // 2x3 or 3x2 grid
        Letter: 4, // 2x2 grid
      },
      landscape: {
        A4: 4, // 2x2 grid (better spacing)
        A3: 6, // 3x2 grid
        Letter: 4, // 2x2 grid
      },
    };
    return chartsConfig[orientation][size] || 4;
  };

  const getChartPages = useCallback(() => {
    const perPage = getChartsPerPage();
    const pages = [];
    for (let i = 0; i < currentFilteredCharts.length; i += perPage) {
      pages.push(currentFilteredCharts.slice(i, i + perPage));
    }
    return pages;
  }, [currentFilteredCharts, getChartsPerPage]);

  const getGridLayout = () => {
    const perPage = getChartsPerPage();
    const orientation = settings.printOrientation.value;
    if (orientation === 'landscape') {
      return perPage <= 4 ? { columns: 2, rows: 2 } : { columns: 3, rows: 2 };
    }
    return perPage <= 4 ? { columns: 2, rows: 2 } : { columns: 2, rows: 3 };
  };

  const getPreviewDimensions = () => {
    const page =
      PRINT_CONFIG.PAGE_DIMENSIONS[settings.pageSize.value] || PRINT_CONFIG.PAGE_DIMENSIONS.A4;
    const isLandscape = settings.printOrientation.value === 'landscape';
    const marginValue = settings.margins.value === 'Minimum' ? 10 : 16;
    const grid = getGridLayout();

    const pageWidth = isLandscape ? page.height : page.width;
    const pageHeight = isLandscape ? page.width : page.height;

    const availableWidth = (pageWidth - marginValue * 2) * PRINT_CONFIG.MM_TO_PX;
    const availableHeight =
      (pageHeight - marginValue * 2) * PRINT_CONFIG.MM_TO_PX - PRINT_CONFIG.HEADER_HEIGHT;

    const totalGapWidth = PRINT_CONFIG.GRID_GAP * (grid.columns - 1);
    const totalGapHeight = PRINT_CONFIG.GRID_GAP * (grid.rows - 1);

    const chartWidth = (availableWidth - totalGapWidth) / grid.columns;
    const chartHeight = (availableHeight - totalGapHeight) / grid.rows;

    const height = Math.max(
      Math.min(chartHeight, PRINT_CONFIG.CHART_HEIGHT.DEFAULT),
      PRINT_CONFIG.CHART_HEIGHT.MIN
    );

    return {
      width: Math.floor(chartWidth - PRINT_CONFIG.CHART_PADDING * 2),
      height: Math.floor(height - PRINT_CONFIG.CHART_PADDING * 2),
    };
  };

  const getPrintDimensions = () => {
    const page =
      PRINT_CONFIG.PAGE_DIMENSIONS[settings.pageSize.value] || PRINT_CONFIG.PAGE_DIMENSIONS.A4;
    const isLandscape = settings.printOrientation.value === 'landscape';
    const marginValue = settings.margins.value === 'Minimum' ? 5 : 10;
    const grid = getGridLayout();

    const pageWidth = isLandscape ? page.height : page.width;
    const pageHeight = isLandscape ? page.width : page.height;

    const pageWidthPx = pageWidth * PRINT_CONFIG.MM_TO_PRINT_PX;
    const pageHeightPx = pageHeight * PRINT_CONFIG.MM_TO_PRINT_PX;
    const marginPx = marginValue * PRINT_CONFIG.MM_TO_PRINT_PX;

    const headerHeight = 30; // Reduced from 80 to 30
    const footerHeight = 10; // Reduced from 20 to 10
    const availableWidth = pageWidthPx - marginPx * 2;
    const availableHeight = pageHeightPx - marginPx * 2 - headerHeight - footerHeight;

    const totalGapWidth = 12 * (grid.columns - 1); // Reduced gap
    const totalGapHeight = 12 * (grid.rows - 1); // Reduced gap

    const chartWidth = (availableWidth - totalGapWidth) / grid.columns;
    const chartHeight = (availableHeight - totalGapHeight) / grid.rows;

    const minChartHeight = isLandscape ? 220 : 200;
    const maxChartHeight = isLandscape ? 400 : 350;
    const finalChartHeight = Math.max(minChartHeight, Math.min(maxChartHeight, chartHeight));

    return {
      width: Math.floor(chartWidth - 20),
      height: Math.floor(finalChartHeight - 20),
      pageWidth: pageWidthPx,
      pageHeight: pageHeightPx,
      marginValue: marginPx,
      headerHeight,
      footerHeight,
      grid,
      availableHeight,
    };
  };

  const handlePrint = async () => {
    if (!hiddenPrintRef.current || chartOrder.length === 0) return;

    // Show immediate feedback
    setStatus({ isPrinting: false, isPreparing: true, forceUpdate: status.forceUpdate });

    try {
      // Minimal delay for UI update
      await new Promise((resolve) => {
        setTimeout(resolve, PRINT_CONFIG.DELAYS.RENDER);
      });

      // Start print preparation in background
      setTimeout(async () => {
        try {
          const printDims = getPrintDimensions();
          const pages = getChartPages();

          // Optimized canvas settings for faster rendering
          const canvas = await html2canvas(hiddenPrintRef.current, {
            scale: 1.2, // Reduced from 1.5 for faster processing
            backgroundColor: '#ffffff',
            useCORS: true,
            logging: false,
            removeContainer: true,
            width: printDims.pageWidth,
            height: printDims.pageHeight * pages.length,
            windowWidth: printDims.pageWidth,
            windowHeight: printDims.pageHeight,
            allowTaint: true, // Allow faster rendering
            foreignObjectRendering: false, // Disable for performance
          });

          // Create and show print dialog immediately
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
          printDoc.write(`
            <!DOCTYPE html>
            <html>
              <head>
                <title>${title}</title>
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
                    page-break-after: always;
                    display: block;
                  }
                  img:last-child {
                    page-break-after: avoid;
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
                <img src="${canvas.toDataURL('image/png', 0.95)}" alt="Print Content" />
              </body>
            </html>
          `);
          printDoc.close();

          // Show print dialog immediately after content is ready
          printFrame.onload = () => {
            setTimeout(() => {
              printFrame.contentWindow.focus();
              printFrame.contentWindow.print();
              document.body.removeChild(printFrame);
              setStatus({ isPrinting: false, isPreparing: false, forceUpdate: status.forceUpdate });
            }, PRINT_CONFIG.DELAYS.SCREENSHOT);
          };
        } catch (error) {
          // console.error('Print error:', error);
          setStatus({ isPrinting: false, isPreparing: false, forceUpdate: status.forceUpdate });
        }
      }, 50); // Very short delay to allow UI update
    } catch (error) {
      // console.error('Print preparation error:', error);
      setStatus({ isPrinting: false, isPreparing: false, forceUpdate: status.forceUpdate });
    }
  };

  const handleClose = () => {
    setIsPrint(false);
    onClose();
  };

  const chartPages = getChartPages();
  const gridLayout = getGridLayout();
  const previewDimensions = getPreviewDimensions();
  const printDimensions = getPrintDimensions();

  const settingsOptions = [
    {
      label: 'Pages',
      key: 'selectedPages',
      options: [
        { id: 1, label: 'All', value: 'All' },
        { id: 2, label: 'Current Page', value: 'Current' },
      ],
    },
    {
      label: 'Orientation',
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
        { id: 2, label: 'A3', value: 'A3' },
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
  ];

  // Move the conditional return to the very end, after all hooks
  if (!show) return null;

  return (
    <div className="main__wrapper__inner" key={`print-config-${status.forceUpdate}`}>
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
                ref={previewRef}
              >
                <div ref={printContentRef}>
                  {chartPages?.map((pageCharts, pageIndex) => (
                    <div
                      key={`page-${pageIndex}`}
                      className="print-page"
                      style={{
                        backgroundColor: '#ffffff',
                        padding: settings.margins.value === 'Minimum' ? '8px' : '12px',
                        minHeight: '85vh',
                        marginBottom: '20px',
                        border: '1px solid #e0e0e0',
                      }}
                    >
                      <div className="print-header">
                        <h4 className="fs-15px fw-bolder mb-3">{title}</h4>
                      </div>

                      <div className="print-content">
                        <div
                          className="print-grid"
                          style={{
                            display: 'grid',
                            gridTemplateColumns: isMobile
                              ? '1fr'
                              : `repeat(${gridLayout.columns}, 1fr)`,
                            gridTemplateRows: `repeat(${gridLayout.rows}, 1fr)`,
                            gap: `${PRINT_CONFIG.GRID_GAP}px`,
                            width: '100%',
                            height: 'auto',
                            marginBottom: '1.5rem',
                          }}
                        >
                          {pageCharts?.map((chartId) => (
                            <div
                              key={`${chartId}-${pageIndex}`}
                              className="print-chart-container"
                              style={{
                                breakInside: 'avoid',
                                pageBreakInside: 'avoid',
                                overflow: 'hidden',
                              }}
                            >
                              <div className="analytics__print__item rounded">
                                <div className="chart-container">
                                  <PrintCard
                                    chartkey={`${chartId}-${status.forceUpdate}`}
                                    chartConfig={chartConfig[chartId]}
                                    filters={getEffectiveFilters(chartId)}
                                    style={{
                                      width: `${previewDimensions.width}px`,
                                      height: `${previewDimensions.height}px`,
                                    }}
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
                        checked={settings.backgroundGraphics}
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
                    disabled={isProcessing || chartOrder.length === 0}
                  >
                    {status.isPreparing && (
                      <div className="spinner-border spinner-border-sm" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    )}
                    {(() => {
                      if (status.isPreparing) return 'Preparing...';
                      if (status.isPrinting) return 'Printing...';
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

        {/* Hidden container for actual print layout - FIXED */}
        <div
          ref={hiddenPrintRef}
          style={{
            position: 'absolute',
            left: '-9999px',
            top: '-9999px',
            backgroundColor: '#ffffff',
            width: `${printDimensions.pageWidth}px`,
            height: `${printDimensions.pageHeight * chartPages.length}px`,
            overflow: 'hidden',
            padding: 0,
            boxSizing: 'border-box',
          }}
        >
          {chartPages?.map((pageCharts, pageIndex) => (
            <div
              key={`hidden-page-${pageIndex}`}
              style={{
                width: '100%',
                height: `${printDimensions.pageHeight}px`,
                padding: `${printDimensions.marginValue / 2}px`,
                pageBreakAfter: pageIndex < chartPages.length - 1 ? 'always' : 'avoid',
                display: 'flex',
                flexDirection: 'column',
                boxSizing: 'border-box',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Header */}
              <div
                style={{
                  height: `${printDimensions.headerHeight}px`,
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
                  {title}
                </h2>
              </div>

              {/* Charts Grid Container */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${printDimensions.grid.columns}, 1fr)`,
                  gridTemplateRows: `repeat(${printDimensions.grid.rows}, 1fr)`,
                  gap: '12px',
                  overflow: 'hidden',
                  boxSizing: 'border-box',
                }}
              >
                {pageCharts?.map((chartId) => (
                  <div
                    key={`hidden-${chartId}-${pageIndex}`}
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
                      chartkey={`hidden-${chartId}-${status.forceUpdate}`}
                      chartConfig={chartConfig[chartId]}
                      filters={getEffectiveFilters(chartId)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PrintConfigure;
