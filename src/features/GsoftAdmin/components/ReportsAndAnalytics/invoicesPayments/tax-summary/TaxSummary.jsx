import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function TaxSummary({ setToastAction }) {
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
        name: 'Tax Remitted',
        data: [
          { label: 'Jan', value: 9000 },
          { label: 'Feb', value: 8500 },
          { label: 'Mar', value: 14000 },
          { label: 'Apr', value: 11000 },
          { label: 'May', value: 12000 },
          { label: 'Jun', value: 9500 },
          { label: 'Jul', value: 10800 },
          { label: 'Aug', value: 11500 },
          { label: 'Sept', value: 16000 },
          { label: 'Oct', value: 14500 },
          { label: 'Nov', value: 15000 },
          { label: 'Dec', value: 18000 },
        ],
      },
      {
        name: 'Tax Remitted Trend',
        data: [
          { label: 'Jan', value: 9000 },
          { label: 'Feb', value: 8500 },
          { label: 'Mar', value: 14000 },
          { label: 'Apr', value: 11000 },
          { label: 'May', value: 12000 },
          { label: 'Jun', value: 9500 },
          { label: 'Jul', value: 10800 },
          { label: 'Aug', value: 11500 },
          { label: 'Sept', value: 16000 },
          { label: 'Oct', value: 14500 },
          { label: 'Nov', value: 15000 },
          { label: 'Dec', value: 18000 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Payment Status Overview',
        data: [
          { label: 'Starstruck Solutions', value: 34000 },
          { label: 'FutureDrive', value: 22000 },
          { label: 'BeyondTech', value: 18000 },
          { label: 'Digital Controlz', value: 17000 },
          { label: 'NovaCore Systems', value: 14000 },
        ],
      },
    ],
  };

  const TotalTaxRemittedChartOptions = () => {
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
      stroke: {
        width: [0, 2],
        curve: 'straight',
      },
      markers: {
        size: 3,
        colors: ['#A020F0'],
        strokeColors: '#fff',
        strokeWidth: 2,
        hover: {
          size: 8,
        },
      },
      plotOptions: {
        bar: {
          columnWidth: '50%',
        },
      },
      colors: ['#A8D1FF', '#A020F0'],
      dataLabels: {
        enabled: false,
      },
      grid: {
        show: false,
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Tax Amount',
        },
      },
    };
    const series = [
      {
        name: 'Tax Remitted',
        type: 'column',
        data: values1,
      },
      {
        name: 'Tax Remitted Trend',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const TopTenantsByTaxRemittedChartOptions = () => {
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
          columnWidth: '60%',
        },
      },
      colors: ['#64B5F6'],
      grid: {
        show: false,
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      xaxis: {
        categories: labels,
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
      },
      yaxis: {
        title: {
          text: 'Tenants',
        },
      },
    };
    const series = [
      {
        name: 'Tax Remitted',
        data: values1,
      },
    ];
    return { options, series };
  };

  const chart1Config = TotalTaxRemittedChartOptions();
  const chart2Config = TopTenantsByTaxRemittedChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Total Tax Remitted',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Top Tenants by tax remitted',
      chartType: 'bar',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup title="Tax Summary" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default TaxSummary;
