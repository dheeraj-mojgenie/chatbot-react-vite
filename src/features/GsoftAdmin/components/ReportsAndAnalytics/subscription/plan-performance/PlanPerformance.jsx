import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function PlanPerformance({ setToastAction }) {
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
        name: 'Plan Popularity by subscribers',
        data: [
          { label: 'Business Plan', value: 44 },
          { label: 'Professional Plan', value: 55 },
          { label: 'Enterprise Plan', value: 41 },
          { label: 'Essential Plan', value: 67 },
          { label: 'Growth Plan', value: 22 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Revenue gained by plans',
        data: [
          { label: 'Essential', value: 45000 },
          { label: 'Growth', value: 65000 },
          { label: 'Business', value: 47000 },
          { label: 'Professional', value: 43000 },
          { label: 'Enterprise', value: 58000 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Essential Plan',
        data: [
          { label: 'January', value: 20000 },
          { label: 'February', value: 25000 },
          { label: 'March', value: 30000 },
          { label: 'April', value: 15000 },
          { label: 'May', value: 40000 },
          { label: 'June', value: 35000 },
          { label: 'July', value: 50000 },
          { label: 'August', value: 28000 },
          { label: 'September', value: 20000 },
          { label: 'October', value: 22000 },
          { label: 'November', value: 18000 },
          { label: 'December', value: 17000 },
        ],
      },
      {
        name: 'Growth Plan',
        data: [
          { label: 'January', value: 50000 },
          { label: 'February', value: 65000 },
          { label: 'March', value: 20000 },
          { label: 'April', value: 40000 },
          { label: 'May', value: 60000 },
          { label: 'June', value: 45000 },
          { label: 'July', value: 35000 },
          { label: 'August', value: 50000 },
          { label: 'September', value: 45000 },
          { label: 'October', value: 60000 },
          { label: 'November', value: 40000 },
          { label: 'December', value: 55000 },
        ],
      },
      {
        name: 'Business Plan',
        data: [
          { label: 'January', value: 30000 },
          { label: 'February', value: 20000 },
          { label: 'March', value: 35000 },
          { label: 'April', value: 10000 },
          { label: 'May', value: 45000 },
          { label: 'June', value: 40000 },
          { label: 'July', value: 50000 },
          { label: 'August', value: 38000 },
          { label: 'September', value: 42000 },
          { label: 'October', value: 30000 },
          { label: 'November', value: 50000 },
          { label: 'December', value: 60000 },
        ],
      },
      {
        name: 'Professional Plan',
        data: [
          { label: 'January', value: 25000 },
          { label: 'February', value: 30000 },
          { label: 'March', value: 15000 },
          { label: 'April', value: 20000 },
          { label: 'May', value: 35000 },
          { label: 'June', value: 25000 },
          { label: 'July', value: 40000 },
          { label: 'August', value: 45000 },
          { label: 'September', value: 38000 },
          { label: 'October', value: 50000 },
          { label: 'November', value: 30000 },
          { label: 'December', value: 20000 },
        ],
      },
      {
        name: 'Enterprise Plan',
        data: [
          { label: 'January', value: 40000 },
          { label: 'February', value: 50000 },
          { label: 'March', value: 30000 },
          { label: 'April', value: 25000 },
          { label: 'May', value: 60000 },
          { label: 'June', value: 50000 },
          { label: 'July', value: 45000 },
          { label: 'August', value: 35000 },
          { label: 'September', value: 40000 },
          { label: 'October', value: 45000 },
          { label: 'November', value: 55000 },
          { label: 'December', value: 70000 },
        ],
      },
    ],
  };

  const PlanPopularityBySubscribersChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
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
      colors: ['#ECBC81'],

      yaxis: {
        title: {
          text: 'Subscription plans',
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
        name: 'Subscription plans',
        data: values1,
      },
    ];
    return { options, series };
  };

  const RevenueGeneratedByVendorsChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart2);
    const options = {
      chart: {
        toolbar: {
          show: true,
          tools: {
            download: true,
          },
        },
      },
      plotOptions: {
        bar: {
          columnWidth: '50%',
          distributed: true,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Revenue',
          style: {
            fontSize: '12px',
            fontWeight: 'bold',
          },
        },
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
      },
      colors: ['#55A8FD', '#1D569B', '#51C2DA', '#7F82D3', '#F4C089'],
    };
    const series = [
      {
        name: 'Revenue',
        type: 'bar',
        data: values1,
      },
    ];
    return { options, series };
  };

  const NumberOfSubscribersPerPlanChartOptions = () => {
    const { labels, values1, values2, values3, values4, values5 } = extractChartData(apiChart3);
    const options = {
      chart: {
        type: 'bar',
        toolbar: {
          show: true,
          tools: {
            download: true,
          },
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '45%',
        },
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent'],
      },
      dataLabels: {
        enabled: false,
      },
      colors: ['#6AAFE6', '#2F72B8', '#D4A4FC', '#8461A9', '#F4BF86'],
      xaxis: {
        categories: labels,
        title: {
          text: 'Months',
        },
      },
      yaxis: {
        labels: {
          formatter: (val) => `${val / 1000}K`,
        },
        title: {
          text: 'Subscribers',
        },
      },
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'center',
      },
      grid: {
        show: true,
        borderColor: '#EAEAEA',
        strokeDashArray: 4,
      },
      tooltip: {
        enabled: true,
        y: {
          formatter: (val) => `$${val.toLocaleString()}`,
        },
      },
    };

    const series = [
      {
        name: 'Essential Plan',
        data: values1,
      },
      {
        name: 'Growth Plan',
        data: values2,
      },
      {
        name: 'Business Plan',
        data: values3,
      },
      {
        name: 'Professional Plan',
        data: values4,
      },
      {
        name: 'Enterprise Plan',
        data: values5,
      },
    ];
    return { options, series };
  };

  const chart1Config = PlanPopularityBySubscribersChartOptions();
  const chart2Config = RevenueGeneratedByVendorsChartOptions();
  const chart3Config = NumberOfSubscribersPerPlanChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Plan Popularity by subscribers',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Revenue Generated by vendors',
      chartType: 'bar',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    3: {
      id: 3,
      title: 'Number of Subscribers per plan',
      chartType: 'bar',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup title="Vendor Cost" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default PlanPerformance;
