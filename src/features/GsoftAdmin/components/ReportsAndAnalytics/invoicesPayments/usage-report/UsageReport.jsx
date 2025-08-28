import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function UsageReport({ setToastAction }) {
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
        name: 'SMS',
        data: [
          { label: 'Jan', value: 35 },
          { label: 'Feb', value: 40 },
          { label: 'Mar', value: 42 },
          { label: 'Apr', value: 45 },
          { label: 'May', value: 43 },
          { label: 'Jun', value: 46 },
          { label: 'Jul', value: 48 },
          { label: 'Aug', value: 50 },
          { label: 'Sept', value: 44 },
          { label: 'Oct', value: 47 },
          { label: 'Nov', value: 55 },
          { label: 'Dec', value: 60 },
        ],
      },
      {
        name: 'Calls',
        data: [
          { label: 'Jan', value: 55 },
          { label: 'Feb', value: 58 },
          { label: 'Mar', value: 60 },
          { label: 'Apr', value: 57 },
          { label: 'May', value: 56 },
          { label: 'Jun', value: 59 },
          { label: 'Jul', value: 61 },
          { label: 'Aug', value: 65 },
          { label: 'Sept', value: 63 },
          { label: 'Oct', value: 55 },
          { label: 'Nov', value: 58 },
          { label: 'Dec', value: 68 },
        ],
      },
      {
        name: 'Purchase',
        data: [
          { label: 'Jan', value: 5 },
          { label: 'Feb', value: 10 },
          { label: 'Mar', value: 15 },
          { label: 'Apr', value: 12 },
          { label: 'May', value: 9 },
          { label: 'Jun', value: 10 },
          { label: 'Jul', value: 14 },
          { label: 'Aug', value: 16 },
          { label: 'Sept', value: 13 },
          { label: 'Oct', value: 15 },
          { label: 'Nov', value: 18 },
          { label: 'Dec', value: 20 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Top Tenants by usage',
        data: [
          { label: 'Starstruck Solutions', value: 33 },
          { label: 'FutureDrive', value: 25 },
          { label: 'BeyondTech', value: 27 },
          { label: 'Digital Controlz', value: 20 },
          { label: 'NovaCore Systems', value: 12 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Current Year',
        data: [
          { label: 'Jan', value: 25 },
          { label: 'Feb', value: 40 },
          { label: 'Mar', value: 45 },
          { label: 'Apr', value: 50 },
          { label: 'May', value: 55 },
          { label: 'Jun', value: 50 },
          { label: 'Jul', value: 52 },
          { label: 'Aug', value: 54 },
          { label: 'Sept', value: 60 },
          { label: 'Oct', value: 55 },
          { label: 'Nov', value: 58 },
          { label: 'Dec', value: 60 },
        ],
      },
      {
        name: 'Previous Year',
        data: [
          { label: 'Jan', value: 45 },
          { label: 'Feb', value: 50 },
          { label: 'Mar', value: 60 },
          { label: 'Apr', value: 58 },
          { label: 'May', value: 55 },
          { label: 'Jun', value: 60 },
          { label: 'Jul', value: 65 },
          { label: 'Aug', value: 68 },
          { label: 'Sept', value: 72 },
          { label: 'Oct', value: 65 },
          { label: 'Nov', value: 60 },
          { label: 'Dec', value: 75 },
        ],
      },
    ],
  };

  const RevenueTrendsByResourcesChartOptions = () => {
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
          text: 'Revenue',
        },
        labels: {
          formatter: (value) => `${value}K`,
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      colors: ['#D81B60', '#4CAF50', '#FFC107'],
      dataLabels: {
        enabled: false,
      },
    };
    const series = [
      {
        name: 'SMS',
        data: values1,
      },
      {
        name: 'Calls',
        data: values2,
      },
      {
        name: 'Purchase',
        data: values3,
      },
    ];
    return { options, series };
  };

  const TopTenantsByUsageChartOptions = () => {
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
          horizontal: true,
          barHeight: '50%',
        },
      },
      xaxis: {
        categories: labels,
        labels: {
          formatter: (value) => `${value}K`,
        },
      },
      yaxis: {
        title: {
          text: 'Tenants',
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      grid: {
        show: false,
      },
      colors: ['#e2a66b'],
      dataLabels: {
        enabled: false,
      },
    };
    const series = [
      {
        name: 'Usage',
        data: values1,
      },
    ];
    return { options, series };
  };

  const ResourceUsageCurrentVsPreviousYearChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart3);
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
          text: 'Revenue',
        },
        labels: {
          formatter: (value) => `${value}K`,
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      colors: ['#32CD32', '#1E40AF'],
      dataLabels: {
        enabled: false,
      },
      grid: {
        show: true,
        strokeDashArray: 3,
      },
    };
    const series = [
      {
        name: 'Current Year',
        data: values1,
      },
      {
        name: 'Previous Year',
        data: values2,
      },
    ];
    return { options, series };
  };

  const chart1Config = RevenueTrendsByResourcesChartOptions();
  const chart2Config = TopTenantsByUsageChartOptions();
  const chart3Config = ResourceUsageCurrentVsPreviousYearChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Revenue Trends By Resources',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Top Tenants by usage',
      chartType: 'bar',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['bar'],
    },
    3: {
      id: 3,
      title: 'Resource Usage Current vs Previous year',
      chartType: 'line',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup title="Usage Report" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default UsageReport;
