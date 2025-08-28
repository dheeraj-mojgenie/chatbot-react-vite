import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function KycStatusOverview({ setToastAction }) {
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
        name: 'KYC Status Overview',
        data: [
          { label: 'Approved Users', value: 60 },
          { label: 'Pending Users', value: 25 },
          { label: 'Rejected Users', value: 15 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'KYC Success Rate',
        data: [
          { label: '25-01', value: 1 },
          { label: '26-01', value: 80 },
          { label: '27-01', value: 60 },
          { label: '28-01', value: 80 },
          { label: '29-01', value: 60 },
          { label: '30-01', value: 40 },
        ],
      },
    ],
  };

  const KycStatusOverviewChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'pie',
        width: '100%',
      },
      labels,
      colors: ['#FFE6DF', '#E78282', '#FFCEAA'],
      legend: {
        show: true,
        position: 'right',
        showForSingleSeries: true,
        fontSize: '14px',
        fontFamily: 'Arial, sans-serif',
      },
      stroke: {
        show: false,
        width: 0,
      },
      animation: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 150,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 350,
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function formatter(val) {
          return `${Math.round(val)}%`;
        },
        style: {
          fontSize: '12px',
          fontWeight: 'bold',
        },
      },
      plotOptions: {
        pie: {
          expandOnClick: true,
          donut: {
            size: '0%',
          },
        },
      },
      tooltip: {
        enabled: true,
        y: {
          formatter: function formatter(val) {
            return `${val} users`;
          },
        },
      },
      responsive: [
        {
          breakpoint: 1024,
          options: {
            chart: {
              width: '100%',
            },
            legend: {
              position: 'bottom',
            },
          },
        },
        {
          breakpoint: 768,
          options: {
            chart: {
              width: '100%',
            },
            legend: {
              position: 'bottom',
            },
          },
        },
        {
          breakpoint: 480,
          options: {
            chart: {
              width: '100%',
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    };
    const series = values1;
    return { options, series };
  };

  const KycApprovedAccountsChartOptions = () => {
    const { name1, labels, values1 } = extractChartData(apiChart2);
    const options = {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: true,
        },
      },
      xaxis: {
        categories: labels,
        title: {
          text: 'Date',
        },
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter: function formatter(value) {
            return `${value}%`;
          },
        },
        title: {
          text: 'Success Rate (%)',
          style: {
            fontSize: '12px',
          },
        },
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#EC897C'],
      stroke: {
        width: 3,
        curve: 'straight',
      },
      markers: {
        size: 5,
        strokeWidth: 2,
        fillOpacity: 1,
        strokeOpacity: 1,
      },
      grid: {
        show: true,
        borderColor: '#e0e0e0',
        strokeDashArray: 3,
      },
      tooltip: {
        enabled: true,
        y: {
          formatter: function formatter(val) {
            return `${val}%`;
          },
        },
      },
    };
    const series = [
      {
        name: name1 || 'KYC Success Rate',
        data: values1,
      },
    ];
    return { options, series };
  };

  const chart1Config = KycStatusOverviewChartOptions();
  const chart2Config = KycApprovedAccountsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'KYC Status Overview',
      chartType: 'pie',
      options: chart1Config?.options,
      series: chart1Config?.series,
      // onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'KYC Success Rate Over Time',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="KYC Status Overview"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default KycStatusOverview;
