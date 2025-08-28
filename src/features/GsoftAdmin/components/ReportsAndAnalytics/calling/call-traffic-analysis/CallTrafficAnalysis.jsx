import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function CallTrafficAnalysis({ setToastAction }) {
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
        name: 'Call Success Rate',
        data: [
          { label: '25-01', value: 250 },
          { label: '26-01', value: 2600 },
          { label: '27-01', value: 2000 },
          { label: '28-01', value: 1500 },
          { label: '29-01', value: 2900 },
          { label: '30-01', value: 3000 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Calls Performed',
        data: [
          { label: '1', value: 10 },
          { label: '2', value: 20 },
          { label: '3', value: 30 },
          { label: '4', value: 40 },
          { label: '5', value: 50 },
          { label: '6', value: 60 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Inbound Calls',
        data: [
          { label: 'Week 1', value: 65 },
          { label: 'Week 2', value: 85 },
          { label: 'Week 3', value: 75 },
          { label: 'Week 4', value: 90 },
        ],
      },
      {
        name: 'Outbound Calls',
        data: [
          { label: 'Week 1', value: 30 },
          { label: 'Week 2', value: 45 },
          { label: 'Week 3', value: 35 },
          { label: 'Week 4', value: 50 },
        ],
      },
    ],
  };

  const AverageCallSuccessRateChartOptions = () => {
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
      colors: ['#00B232'],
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
          text: 'Success rate (%)',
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

  const CallFrequencyChartOptions = () => {
    const { labels, name1, values1 } = extractChartData(apiChart2);
    const options = {
      chart: {
        type: 'area',
        animations: { enabled: false },
        redrawOnWindowResize: true,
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
        events: chartEvents,
      },
      stroke: {
        curve: 'straight',
        width: 2,
      },
      fill: {
        type: 'solid',
        opacity: 0.3,
      },
      markers: { size: 0 },
      dataLabels: { enabled: false },
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'center',
        fontSize: '13px',
        fontWeight: 'bold',
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Number of Calls',
          style: { fontSize: '11px', fontWeight: 'bold' },
        },
      },
      colors: ['#64A5F5'],
    };
    const series = [
      {
        name: name1,
        data: values1,
      },
    ];
    return { options, series };
  };

  const TotalInboundAndOutboundCallsChartOptions = () => {
    const { labels, name1, name2, values1, values2 } = extractChartData(apiChart3);
    const options = {
      chart: {
        type: 'bar',
        height: 350,
        animations: { enabled: false },
        redrawOnWindowResize: true,
        toolbar: { show: false },
        events: chartEvents,
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '55%',
          endingShape: 'rounded',
        },
      },
      dataLabels: { enabled: false },
      stroke: { show: true, width: 2, colors: ['transparent'] },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: { text: 'Number of Calls' },
      },
      fill: { opacity: 1 },
      tooltip: {
        y: { formatter: (val) => `$${val}` },
      },
      colors: ['#54B4FA', '#26609C'],
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
    };
    const series = [
      { name: name1, data: values1 },
      { name: name2, data: values2 },
    ];
    return { options, series };
  };

  const chart1Config = AverageCallSuccessRateChartOptions();
  const chart2Config = CallFrequencyChartOptions();
  const chart3Config = TotalInboundAndOutboundCallsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Average Call Success rate',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Call Frequency',
      chartType: 'area',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    3: {
      id: 3,
      title: 'Total inbound and outbound calls',
      chartType: 'bar',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['bar'],
    },
  };

  return (
    <ChartSetup
      title="Call Traffic Analysis"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default CallTrafficAnalysis;
