import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function CallQualityMetrics({ setToastAction }) {
  const extractChartData = (response) => {
    if (!response.series || response.series.length === 0) {
      return { labels: [] };
    }
    const maxLength = Math.max(...response.series.map((s) => s.data.length));
    const labels = Array.from({ length: maxLength }, (_, i) => {
      const label = response.series[0]?.data?.[i]?.label;
      return typeof label === 'string' ? label : 'Unknown';
    });
    const result = { labels };
    response.series.forEach((seriesData, index) => {
      const nameProp = `name${index + 1}`;
      const valuesProp = `values${index + 1}`;
      result[nameProp] = seriesData.name;
      const values = Array.from({ length: maxLength }, (_, i) => {
        const val = seriesData.data?.[i]?.value;
        return typeof val === 'number' && !Number?.isNaN(val) ? val : 0;
      });
      result[valuesProp] = values;
    });
    return result;
  };

  const chartEvents = {
    mounted: (chartContext) => {
      setTimeout(() => {
        if (chartContext && typeof chartContext.windowResizeHandler === 'function') {
          chartContext.windowResizeHandler();
        }
      }, 300);
    },
  };

  const apiChart1 = {
    series: [
      {
        name: 'Call Drops',
        data: [
          { label: '25-01', value: 40 },
          { label: '26-01', value: 50 },
          { label: '27-01', value: 150 },
          { label: '28-01', value: 170 },
          { label: '29-01', value: 500 },
          { label: '30-01', value: 800 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Avg. number of minutes per call',
        data: [
          { label: 'Jan', value: 3 },
          { label: 'Feb', value: 3.5 },
          { label: 'Mar', value: 4.5 },
          { label: 'Apr', value: 5 },
        ],
      },
      {
        name: 'Avg. number of minutes per month',
        data: [
          { label: 'Jan', value: 30 },
          { label: 'Feb', value: 45 },
          { label: 'Mar', value: 35 },
          { label: 'Apr', value: 50 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Call Latency',
        data: [
          { label: 'Jan', value: 30 },
          { label: 'Feb', value: 45 },
          { label: 'Mar', value: 150 },
          { label: 'Apr', value: 50 },
        ],
      },
    ],
  };

  const CallsDropRateChartOptions = () => {
    const { labels, name1, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: { enabled: false },
        animations: {
          enabled: false,
          dynamicAnimation: { enabled: false },
        },
        redrawOnWindowResize: true,
        events: chartEvents,
      },
      xaxis: {
        categories: labels,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#8F25E0'],
      stroke: {
        width: 2,
        curve: 'straight',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: { show: true },
        axisTicks: { show: true },
        labels: {
          formatter(value) {
            return `${value}K`;
          },
        },
        title: {
          text: 'Call Drop rate (CDR%)',
          align: 'center',
        },
      },
      grid: { show: false },
    };
    const series = [
      {
        name: name1,
        data: values1,
      },
    ];
    return { options, series };
  };

  const AverageCallDurationChartOptions = () => {
    const { labels, name1, name2, values1, values2 } = extractChartData(apiChart2);
    const options = {
      chart: {
        type: 'bar',
        stacked: false,
        toolbar: {
          show: true,
          tools: {
            download: true,
            selection: false,
            zoom: false,
            zoomin: false,
            zoomout: false,
            pan: false,
            reset: false,
          },
        },
      },
      colors: ['#87CEFA', '#800080'],
      stroke: { width: [2, 2], curve: 'straight' },
      markers: {
        size: 2,
        shape: 'circle',
        strokeWidth: 2,
        strokeColors: '#800080',
        fillOpacity: 1,
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: { text: 'Minutes Per Call' },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
    };
    const series = [
      { name: name1, type: 'column', data: values1 },
      { name: name2, type: 'line', data: values2 },
    ];
    return { options, series };
  };

  const CallsLatencyChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart3);
    const options = {
      chart: {
        id: 'column-chart',
        stacked: false,
        zoom: {
          enabled: false,
        },
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#D3CB71'],
      stroke: {
        width: 1,
        curve: 'smooth',
      },
      markers: {
        size: 3,
      },
      xaxis: {
        categories: labels,
        tickAmount: 12,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}K`;
          },
        },
        title: {
          text: 'Call Latency (%)',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    };
    const series = [
      {
        name: 'Call Latency',
        type: 'column',
        data: values1,
      },
    ];

    return { options, series };
  };

  const chart1Config = CallsDropRateChartOptions();
  const chart2Config = AverageCallDurationChartOptions();
  const chart3Config = CallsLatencyChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Calls Drop rate',
      chartType: 'line',
      options: chart1Config.options,
      series: chart1Config.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Average Call Duration',
      chartType: 'bar',
      options: chart2Config.options,
      series: chart2Config.series,
      onlyAllowChart: ['bar'],
    },
    3: {
      id: 3,
      title: 'Calls latency',
      chartType: 'bar',
      options: chart3Config.options,
      series: chart3Config.series,
      onlyAllowChart: ['bar'],
    },
  };

  return (
    <ChartSetup
      title="Call Quality Metrics"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default CallQualityMetrics;
