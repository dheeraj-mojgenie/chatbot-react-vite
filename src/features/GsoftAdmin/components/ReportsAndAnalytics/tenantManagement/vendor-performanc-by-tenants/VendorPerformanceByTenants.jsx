import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function VendorPerformanceByTenants({ setToastAction }) {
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
        name: 'Average Call Success rate',
        data: [
          { label: 'Vendor - 1', value: 300 },
          { label: 'Vendor - 2', value: 50 },
          { label: 'Vendor - 3', value: 150 },
          { label: 'Vendor - 4', value: 170 },
          { label: 'Vendor - 5', value: 500 },
          { label: 'Vendor - 6', value: 800 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Call quality rate',
        data: [
          { label: 'Vendor - 1', value: 300 },
          { label: 'Vendor - 2', value: 500 },
          { label: 'Vendor - 3', value: 600 },
          { label: 'Vendor - 4', value: 170 },
          { label: 'Vendor - 5', value: 500 },
          { label: 'Vendor - 6', value: 800 },
        ],
      },
    ],
  };

  const AverageCallSuccessRateChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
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
      colors: ['#00B232'],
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
          text: 'Success rate (%)',
          align: 'center',
        },
      },

      grid: {
        show: false,
      },
    };
    const series = [
      {
        name: 'Call Drops',
        data: values1,
      },
    ];
    return { options, series };
  };

  const CallQualityRateChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart2);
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
          text: 'Average Call Duration',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    };
    const series = [
      {
        name: 'Call Quality',
        data: values1,
      },
    ];
    return { options, series };
  };

  const chart1Config = AverageCallSuccessRateChartOptions();
  const chart2Config = CallQualityRateChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Average Call Success rate',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      hight: 200,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Call quality rate',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      hight: 200,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Vendor Performance By Tenants"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
      vendorTypeTab
    />
  );
}

export default VendorPerformanceByTenants;
