import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function WalletBalanceByTenants({ setToastAction }) {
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
        name: 'Calls',
        data: [
          { label: 'Jan', value: 18 },
          { label: 'Feb', value: 12 },
          { label: 'Mar', value: 10 },
          { label: 'Apr', value: 11 },
          { label: 'May', value: 15 },
          { label: 'Jun', value: 13 },
          { label: 'Jul', value: 12 },
          { label: 'Aug', value: 14 },
          { label: 'Sept', value: 11 },
          { label: 'Oct', value: 16 },
          { label: 'Nov', value: 13 },
          { label: 'Dec', value: 15 },
        ],
      },
      {
        name: 'SMS',
        data: [
          { label: 'Jan', value: 10 },
          { label: 'Feb', value: 9 },
          { label: 'Mar', value: 8.5 },
          { label: 'Apr', value: 6 },
          { label: 'May', value: 7 },
          { label: 'Jun', value: 7.5 },
          { label: 'Jul', value: 9 },
          { label: 'Aug', value: 9.5 },
          { label: 'Sept', value: 10 },
          { label: 'Oct', value: 5 },
          { label: 'Nov', value: 6.5 },
          { label: 'Dec', value: 7.5 },
        ],
      },
      {
        name: 'Purchase',
        data: [
          { label: 'Jan', value: 5 },
          { label: 'Feb', value: 6 },
          { label: 'Mar', value: 5.5 },
          { label: 'Apr', value: 7 },
          { label: 'May', value: 8.5 },
          { label: 'Jun', value: 9.5 },
          { label: 'Jul', value: 10 },
          { label: 'Aug', value: 8.5 },
          { label: 'Sept', value: 6 },
          { label: 'Oct', value: 9 },
          { label: 'Nov', value: 8 },
          { label: 'Dec', value: 11 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Top up amount',
        data: [
          { label: 'Jan', value: 60 },
          { label: 'Feb', value: 55 },
          { label: 'Mar', value: 50 },
          { label: 'Apr', value: 45 },
          { label: 'May', value: 70 },
          { label: 'Jun', value: 65 },
          { label: 'Jul', value: 75 },
          { label: 'Aug', value: 72 },
          { label: 'Sept', value: 60 },
          { label: 'Oct', value: 66 },
          { label: 'Nov', value: 70 },
          { label: 'Dec', value: 80 },
        ],
      },
      {
        name: 'Top up trend',
        data: [
          { label: 'Jan', value: 65 },
          { label: 'Feb', value: 60 },
          { label: 'Mar', value: 52 },
          { label: 'Apr', value: 48 },
          { label: 'May', value: 75 },
          { label: 'Jun', value: 68 },
          { label: 'Jul', value: 77 },
          { label: 'Aug', value: 74 },
          { label: 'Sept', value: 62 },
          { label: 'Oct', value: 68 },
          { label: 'Nov', value: 72 },
          { label: 'Dec', value: 82 },
        ],
      },
    ],
  };

  const WalletUsageTrendChartOptions = () => {
    const { labels, values1, values2, values3 } = extractChartData(apiChart1);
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
        size: 4,
        hover: {
          size: 6,
        },
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Wallet Amount',
        },
        labels: {
          formatter: (value) => `${value}K`,
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      colors: ['#29b6f6', '#1e3a8a', '#f57c00'],
      dataLabels: {
        enabled: false,
      },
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

  const WalletTopUpByAmountChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart2);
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
        width: [0, 2],
      },
      markers: {
        size: 4,
        hover: {
          size: 6,
        },
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Wallet Amount',
        },
        labels: {
          formatter: (value) => `${value}K`,
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      colors: ['#ffb3b3', '#1e3a8a'],
      dataLabels: {
        enabled: false,
      },
    };
    const series = [
      {
        name: 'Top up amount',
        type: 'column',
        data: values1,
      },
      {
        name: 'Top up trend',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const chart1Config = WalletUsageTrendChartOptions();
  const chart2Config = WalletTopUpByAmountChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Wallet Usage Trend',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Wallet Top Up By Amount',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Wallet Balance Overview"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default WalletBalanceByTenants;
