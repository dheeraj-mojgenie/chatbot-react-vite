import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function WalletRechargeTrends({ setToastAction }) {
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
        name: 'Top up amount',
        data: [
          { label: 'Jan', value: 60000 },
          { label: 'Feb', value: 65000 },
          { label: 'Mar', value: 50000 },
          { label: 'Apr', value: 40000 },
          { label: 'May', value: 70000 },
          { label: 'Jun', value: 45000 },
          { label: 'Jul', value: 68000 },
          { label: 'Aug', value: 64000 },
          { label: 'Sept', value: 47000 },
          { label: 'Oct', value: 60000 },
          { label: 'Nov', value: 67000 },
          { label: 'Dec', value: 75000 },
        ],
      },
      {
        name: 'Top up trend',
        data: [
          { label: 'Jan', value: 62000 },
          { label: 'Feb', value: 66000 },
          { label: 'Mar', value: 48000 },
          { label: 'Apr', value: 42000 },
          { label: 'May', value: 72000 },
          { label: 'Jun', value: 46000 },
          { label: 'Jul', value: 70000 },
          { label: 'Aug', value: 65000 },
          { label: 'Sept', value: 46000 },
          { label: 'Oct', value: 61000 },
          { label: 'Nov', value: 68000 },
          { label: 'Dec', value: 77000 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Top up Frequency',
        data: [
          { label: 'Jan', value: 60 },
          { label: 'Feb', value: 65 },
          { label: 'Mar', value: 50 },
          { label: 'Apr', value: 40 },
          { label: 'May', value: 75 },
          { label: 'Jun', value: 45 },
          { label: 'Jul', value: 65 },
          { label: 'Aug', value: 64 },
          { label: 'Sept', value: 47 },
          { label: 'Oct', value: 60 },
          { label: 'Nov', value: 61 },
          { label: 'Dec', value: 80 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Top up Frequency',
        data: [
          { label: 'Starstruck Solutions', value: 140 },
          { label: 'Nanotech Systems', value: 130 },
          { label: 'Digital Controlz', value: 120 },
          { label: 'MagnaCore', value: 110 },
          { label: 'Hyperbotics', value: 100 },
          { label: 'Pixel Sharp', value: 95 },
          { label: 'Cody Fisher', value: 70 },
          { label: 'BeyondTech', value: 65 },
          { label: 'Electronix Systemz', value: 60 },
          { label: 'ZenByte', value: 50 },
        ],
      },
    ],
  };

  const WalletTopUpByAmountChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart1);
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
      plotOptions: {
        bar: {
          columnWidth: '50%',
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: 'straight',
        width: [0, 3],
      },
      markers: {
        size: 3,
        strokeColors: '#264de4',
        strokeWidth: 1,
        hover: { size: 5 },
      },
      legend: {
        position: 'top',
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Wallet Amount',
          style: { fontSize: '11px', fontWeight: 'bold' },
        },
        labels: {
          formatter: (val) => `${val / 1000}K`,
        },
      },
      colors: ['#ffb3b3', '#264de4'],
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

  const WalletTopUpByFrequencyChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart2);
    const options = {
      chart: {
        type: 'bar',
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
      plotOptions: {
        bar: {
          columnWidth: '50%',
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: true,
        showForSingleSeries: true,
        position: 'top',
        horizontalAlign: 'center',
        labels: {
          colors: '#333',
          useSeriesColors: false,
        },
        fontSize: '13px',
        fontWeight: 'normal',
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Frequency',
          style: { fontSize: '11px', fontWeight: 'normal' },
        },
      },
      colors: ['#A7C7E7'],
    };
    const series = [
      {
        name: 'Top up Frequency',
        data: values1,
      },
    ];
    return { options, series };
  };

  const Top10FrequentTopUpCustomersChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart3);
    const options = {
      chart: {
        type: 'bar',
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
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: '60%',
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
      },
      grid: {
        show: false,
      },
      xaxis: {
        title: {
          text: '',
        },
        labels: {
          style: {
            fontSize: '11px',
          },
        },
      },
      yaxis: {
        title: {
          text: 'Customers',
          style: { fontSize: '11px', fontWeight: 'bold' },
        },
        categories: labels,
      },
      colors: ['#F4A460'],
    };
    const series = [
      {
        name: 'Customers',
        data: values1,
      },
    ];
    return { options, series };
  };

  const chart1Config = WalletTopUpByAmountChartOptions();
  const chart2Config = WalletTopUpByFrequencyChartOptions();
  const chart3Config = Top10FrequentTopUpCustomersChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Wallet Top Up By Amount',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Wallet Top Up By Frequency',
      chartType: 'bar',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    3: {
      id: 3,
      title: 'Top 10 Frequent Top Up Customers',
      chartType: 'bar',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Wallet Recharge Trends"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default WalletRechargeTrends;
