import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function CustomerUsage({ setToastAction }) {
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
        name: 'Calls Performed',
        data: [
          { label: 'Robert Fox', value: 44 },
          { label: 'Leslie Alexander', value: 55 },
          { label: 'Brooklyn Simmons', value: 41 },
          { label: 'Cody Fisher', value: 67 },
          { label: 'Albert Flores', value: 22 },
          { label: 'Bessie Cooper', value: 43 },
          { label: 'Jerome Bell', value: 55 },
          { label: 'Jenny Wilson', value: 41 },
          { label: 'Annette Black', value: 67 },
          { label: 'Guy Hawkins', value: 22 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Call Usages by Customers',
        data: [
          { label: 'Jan', value: 30 },
          { label: 'Feb', value: 45 },
          { label: 'Mar', value: 150 },
          { label: 'Apr', value: 50 },
        ],
      },
    ],
  };

  const Top10CustomersWithHighUsageChartOptions = () => {
    const { labels, name1, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'bar',
        stacked: true,
        horizontal: true,
      },
      plotOptions: {
        bar: {
          horizontal: true,
        },
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: labels,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#42C1D1'],
      yaxis: {
        title: {
          text: 'Minutes',
          align: 'center',
        },
      },
      grid: {
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
    };
    const series = [
      {
        name: name1,
        data: values1,
      },
    ];
    return { options, series };
  };

  const CustomerUsageTrendChartOptions = () => {
    const { labels, name1, values1 } = extractChartData(apiChart2);
    const options = {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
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
          text: 'Minutes',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    };
    const series = [
      {
        name: name1,
        data: values1,
      },
    ];
    return { options, series };
  };

  const chart1Config = Top10CustomersWithHighUsageChartOptions();
  const chart2Config = CustomerUsageTrendChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Top 10 Customers with high usage',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['bar'],
    },
    2: {
      id: 2,
      title: 'Customer Usage trend',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Customer Usage"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default CustomerUsage;
