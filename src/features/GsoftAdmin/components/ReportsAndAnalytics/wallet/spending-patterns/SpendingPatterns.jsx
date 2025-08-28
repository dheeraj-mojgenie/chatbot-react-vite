import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function SpendingPatterns({ setToastAction }) {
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

  const apiChart1 = {
    series: [
      {
        name: 'Overall Wallet Usage',
        data: [
          { label: 'Calls', value: 40 },
          { label: 'SMS', value: 30 },
          { label: 'Plan Renewal', value: 20 },
          { label: 'Purchases', value: 10 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Calls',
        data: [
          { label: 'Jan', value: 20000 },
          { label: 'Feb', value: 12000 },
          { label: 'Mar', value: 10000 },
          { label: 'Apr', value: 13000 },
          { label: 'May', value: 17000 },
          { label: 'Jun', value: 14000 },
          { label: 'Jul', value: 11000 },
          { label: 'Aug', value: 12500 },
          { label: 'Sept', value: 15000 },
          { label: 'Oct', value: 13500 },
          { label: 'Nov', value: 12000 },
          { label: 'Dec', value: 14500 },
        ],
      },
      {
        name: 'SMS',
        data: [
          { label: 'Jan', value: 10000 },
          { label: 'Feb', value: 9500 },
          { label: 'Mar', value: 8700 },
          { label: 'Apr', value: 9100 },
          { label: 'May', value: 9800 },
          { label: 'Jun', value: 9900 },
          { label: 'Jul', value: 9700 },
          { label: 'Aug', value: 10100 },
          { label: 'Sept', value: 11000 },
          { label: 'Oct', value: 9300 },
          { label: 'Nov', value: 9700 },
          { label: 'Dec', value: 10500 },
        ],
      },
      {
        name: 'Purchase',
        data: [
          { label: 'Jan', value: 5000 },
          { label: 'Feb', value: 8000 },
          { label: 'Mar', value: 7000 },
          { label: 'Apr', value: 6000 },
          { label: 'May', value: 5500 },
          { label: 'Jun', value: 7200 },
          { label: 'Jul', value: 8000 },
          { label: 'Aug', value: 6800 },
          { label: 'Sept', value: 6000 },
          { label: 'Oct', value: 5000 },
          { label: 'Nov', value: 7500 },
          { label: 'Dec', value: 8500 },
        ],
      },
    ],
  };

  const OverallWalletUsageChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'pie',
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
      labels,
      legend: {
        position: 'right',
        horizontalAlign: 'center',
      },
      dataLabels: {
        enabled: true,
        formatter: (val, { seriesIndex }) => {
          const amounts = [40000, 40000, 2000, 40000];
          return `${val.toFixed(2)}% \n(₹${amounts[seriesIndex]})`;
        },
        style: {
          fontSize: '12px',
        },
      },
      colors: ['#FFE4C4', '#D88C76', '#FFA07A', '#A52A2A'],
    };
    const series = values1;
    return { options, series };
  };

  const WalletUsageTrendChartOptions = () => {
    const { labels, values1, values2, values3 } = extractChartData(apiChart2);
    const options = {
      chart: {
        type: 'line',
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
      stroke: {
        curve: 'straight',
        width: 2,
      },
      markers: {
        size: 3,
        shape: 'circle',
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'center',
        fontSize: '13px',
        fontWeight: 'normal',
        labels: {
          colors: '#333',
          useSeriesColors: false,
        },
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Wallet Amount',
          style: { fontSize: '11px', fontWeight: 'normal' },
        },
      },
      colors: ['#64C2F5', '#1E3A8A', '#F97316'],
    };
    const series = [
      {
        name: 'Calls',
        data: values1,
      },
      {
        name: 'SMS',
        data: values2,
      },
      {
        name: 'Purchase',
        data: values3,
      },
    ];
    return { options, series };
  };

  const chart1Config = OverallWalletUsageChartOptions();
  const chart2Config = WalletUsageTrendChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Overall Wallet Usage',
      chartType: 'pie',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['pie'],
    },
    2: {
      id: 2,
      title: 'Wallet Usage Trend',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Spending Patterns"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default SpendingPatterns;
