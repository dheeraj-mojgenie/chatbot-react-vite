import React, { useState, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ReportSubHeaderStrip from '../components/ReportSubHeaderStrip';
import ChartCard from './ChartCard';
import AnalyticsFilter from '../components/AnalyticsFilter';
import CardSettings from '../components/CardSettings';
import ChartFilterCanvas from '../model/ChartFilterCanvas';
import useStore from '../../../store';
import PrintConfigure from './PrintConfigure';

function ChartLayout({ setToastAction, title, vendorTypeTab = false, CHARTS_ARRAY }) {
  const { isListPrint, setIsPrint, setIsListPrint } = useStore();

  const navigate = useNavigate();
  const printContentRef = useRef();
  const filterLogRef = useRef(null);
  const [showModal, setShowModal] = useState({ isVisible: false, type: '', chartId: null });
  const [expandedChartId, setExpandedChartId] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [chartConfig, setChartConfig] = useState(CHARTS_ARRAY);
  const [vendorType, setvendorType] = useState('calls');
  const [chartSpecificFilters, setChartSpecificFilters] = useState({});
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [globalFilters, setGlobalFilters] = useState({
    period: {
      id: 3,
      label: 'This Week',
      value: 'this week',
    },
    startDate: '2023-01-01',
    endDate: '2023-01-31',
    timezone: {
      id: 1,
      label: 'UTC+05:30 - Indian Standard Time',
      value: 'UTC+05:30',
    },
    orderBy: {
      id: 1,
      label: 'Days',
      value: 'days',
    },
    filterType: null,
    filterOperator: null,
    filterValue: '',
  });

  const handleExpandChart = useCallback(
    (id) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      if (expandedChartId !== null && expandedChartId !== id) {
        setExpandedChartId(null);
        setTimeout(() => {
          setExpandedChartId(id);
          setTimeout(() => setIsTransitioning(false), 300);
        }, 100);
      } else {
        if (expandedChartId === id) {
          setExpandedChartId(null);
        } else {
          setExpandedChartId(id);
        }
        setTimeout(() => setIsTransitioning(false), 400);
      }
    },
    [expandedChartId, isTransitioning]
  );

  const CHART_INDEX_ORDER = useMemo(() => {
    const defaultOrder = Object.keys(CHARTS_ARRAY)?.map(Number);
    if (expandedChartId) {
      return [expandedChartId, ...defaultOrder.filter((id) => id !== expandedChartId)];
    }
    return defaultOrder;
  }, [expandedChartId]);

  const handleGlobalFilterUpdate = useCallback((newFilters) => {
    filterLogRef.current = newFilters;
    setGlobalFilters(newFilters);
  }, []);

  const handleChartSpecificFilterUpdate = useCallback((newFilters, targetChartId = null) => {
    if (targetChartId) {
      setChartSpecificFilters((prev) => ({
        ...prev,
        [targetChartId]: newFilters,
      }));
    } else {
      setGlobalFilters(newFilters);
      setChartSpecificFilters({});
    }
  }, []);

  const getEffectiveFilters = useCallback(
    (chartId) => chartSpecificFilters[chartId] || globalFilters,
    [chartSpecificFilters, globalFilters]
  );

  const handleSubHeaderDropDownItemClick = (item) => {
    switch (item.action) {
      case 'export_excel':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      case 'export_pdf':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      case 'export_csv':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      case 'email_pdf':
        setToastAction({
          isVisible: true,
          type: 'success',
          message: `Saved: You have successfully saved the View ${item.action}`,
        });
        break;
      case 'print':
        setIsPrint(true);
        setShowPrintPreview(true);
        break;
      default:
        break;
    }
  };

  const updatedConfig = useCallback((chartType, chartId) => {
    if (chartId && chartType) {
      setChartConfig((prevConfig) => ({
        ...prevConfig,
        [chartId]: {
          ...prevConfig[chartId],
          chartType,
        },
      }));
    }
  }, []);

  const handleChartDropDownItemClick = (item, chartId) => {
    switch (item.action) {
      case 'line':
        updatedConfig('line', chartId);
        break;
      case 'area':
        updatedConfig('area', chartId);
        break;
      case 'bar':
        updatedConfig('bar', chartId);
        break;
      case 'underlying_data':
        navigate('/gsoft-admin/reports/underlying-data-call-traffic-analysis/');
        break;
      case 'view_filter':
        setShowModal({ isVisible: true, type: 'chart-filter-canvas', chartId });
        break;
      default:
        break;
    }
  };

  return (
    <>
      {!showPrintPreview && !isListPrint && (
        <div className="row">
          <div className="analytics-header-outer">
            <ReportSubHeaderStrip
              title={title || ''}
              setShowModal={setShowModal}
              handleDropDownItemClick={handleSubHeaderDropDownItemClick}
            />
          </div>

          <div className="main-body" ref={printContentRef}>
            <div
              className="scroll__desktop ox-hidden bg-white shadow-1 rounded-bottom"
              style={{ height: 'calc(100vh - 205px)' }}
            >
              <div>
                <div id="analytic-graph-section" className="container-fluid pt-2">
                  <div className="row p-3">
                    {vendorTypeTab && (
                      <div className="button-groups mb-3">
                        <button
                          type="button"
                          className={`toggle-button ${vendorType === 'calls' ? 'active' : ''}`}
                          onClick={() => setvendorType('calls')}
                        >
                          Calls
                        </button>
                        <button
                          type="button"
                          className={`toggle-button ${vendorType === 'sms' ? 'active' : ''}`}
                          onClick={() => setvendorType('sms')}
                          disabled
                        >
                          SMS
                        </button>
                      </div>
                    )}

                    {CHART_INDEX_ORDER?.map((chartId) => (
                      <ChartCard
                        key={chartId}
                        chartkey={`${chartId}-${chartConfig[chartId]?.chartType}`}
                        chartId={chartId}
                        filters={getEffectiveFilters(chartId)}
                        isExpanded={chartId === expandedChartId}
                        chartConfig={chartConfig[chartId]}
                        onExpand={handleExpandChart}
                        handleDropDownItemClick={(clikedItem) => {
                          handleChartDropDownItemClick(clikedItem, chartId);
                        }}
                      />
                    ))}
                  </div>
                </div>
                <AnalyticsFilter onFilterUpdate={handleGlobalFilterUpdate} />
                <CardSettings />
              </div>
            </div>
          </div>
        </div>
      )}

      <ChartFilterCanvas
        show={showModal.isVisible && showModal.type === 'chart-filter-canvas'}
        onClose={() => setShowModal({ isVisible: false, type: '', chartId: null })}
        onSubmit={(newFilters) => handleChartSpecificFilterUpdate(newFilters, showModal.chartId)}
        isLoading={false}
        targetChartId={showModal.chartId}
        currentFilters={showModal.chartId ? getEffectiveFilters(showModal.chartId) : globalFilters}
      />

      <PrintConfigure
        show={showPrintPreview || isListPrint}
        onClose={() => {
          if (isListPrint) {
            setIsListPrint(false);
            navigate(-1);
          }
          setShowPrintPreview(false);
        }}
        title={title}
        chartOrder={CHART_INDEX_ORDER}
        chartConfig={chartConfig}
        getEffectiveFilters={getEffectiveFilters}
      />
    </>
  );
}

export default ChartLayout;
