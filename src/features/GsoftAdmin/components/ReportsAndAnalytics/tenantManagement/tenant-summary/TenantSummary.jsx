import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function TenantSummary({ setToastAction }) {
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
        name: 'Active vs Inactive subscriptions',
        data: [
          { label: 'Active Subscription', value: 75 },
          { label: 'Inactive Subscription', value: 25 },
        ],
      },
    ],
  };

  // const apiChart2 = {
  //   series: [
  //     {
  //       name: 'Product Usage by tenants',
  //       data: [
  //         { label: 'Voice', value: 3 },
  //         { label: 'Chat', value: 4 },
  //         { label: 'Desk', value: 5 },
  //         { label: 'Campaign', value: 6 },
  //       ],
  //     },
  //   ],
  // };

  const apiChart3 = {
    series: [
      {
        name: 'Resource Consumption by tenants',
        data: [
          { label: 'Calls', value: 65000 },
          { label: 'SMS', value: 60000 },
          { label: 'DID Number', value: 40000 },
        ],
      },
    ],
  };

  const apiChart4 = {
    data: [
      { name: 'USA', coordinates: [-100, 38], value: 1000, color: '#EF4444' },
      { name: 'Australia', coordinates: [133.7751, -25.2744], value: 300, color: '#1E293B' },
      { name: 'Canada', coordinates: [-106.3468, 56.1304], value: 500, color: '#3B82F6' },
      { name: 'Germany', coordinates: [10.4515, 51.1657], value: 700, color: '#22C55E' },
    ],
  };

  const ActiveVsInactiveSubscriptionsChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'pie',
        padding: 0,
        height: '100%',
      },
      labels,
      colors: ['#B3E4FF', '#334F8D'],
      legend: {
        show: true,
        position: 'right',
        showForSingleSeries: true,
      },
      stroke: {
        show: false,
        width: 0,
        colors: undefined,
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

  // const ProductUsageByTenantsChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart2);
  //   const options = {
  //     chart: {
  //       type: 'bar',
  //       padding: 0,
  //       toolbar: {
  //         show: true,
  //         tools: {
  //           download: true,
  //         },
  //       },
  //     },
  //     plotOptions: {
  //       bar: {
  //         horizontal: false,
  //         columnWidth: '40%',
  //         distributed: true,
  //       },
  //     },
  //     dataLabels: {
  //       enabled: false,
  //     },
  //     colors: ['#2F72B8', '#D4A4FC', '#8461A9', '#4EC3DD'],
  //     xaxis: {
  //       categories: labels,
  //       labels: {
  //         style: {
  //           fontSize: '13px',
  //           fontWeight: 500,
  //         },
  //       },
  //     },
  //     yaxis: {
  //       labels: {
  //         formatter: (val) => `${val / 1000}K`,
  //         style: {
  //           fontSize: '12px',
  //           fontWeight: 500,
  //         },
  //       },
  //       title: {
  //         text: 'Revenue',
  //         style: {
  //           fontSize: '12px',
  //           fontWeight: 600,
  //         },
  //       },
  //     },
  //     grid: {
  //       show: true,
  //       borderColor: '#EAEAEA',
  //       strokeDashArray: 4,
  //     },
  //     legend: {
  //       show: true,
  //       position: 'top',
  //       horizontalAlign: 'center',
  //     },
  //     tooltip: {
  //       enabled: true,
  //       y: {
  //         formatter: (val) => `$${val.toLocaleString()}`,
  //       },
  //     },
  //   };
  //   const series = [
  //     {
  //       name: 'No. of Tenants Using',
  //       data: values1,
  //     },
  //   ];
  //   return { options, series };
  // };

  const ResourceConsumptionByTenantsChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart3);
    const options = {
      chart: {
        type: 'bar',
        padding: 0,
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
          columnWidth: '40%',
          distributed: true,
        },
      },
      dataLabels: {
        enabled: false,
      },
      colors: ['#42527E', '#D0C483', '#69A8FF'],
      xaxis: {
        categories: labels,
        labels: {
          style: {
            fontSize: '13px',
            fontWeight: 500,
          },
        },
      },
      yaxis: {
        labels: {
          formatter: (val) => `${val / 1000}K`,
          style: {
            fontSize: '12px',
            fontWeight: 500,
          },
        },
        title: {
          text: 'No. of Tenants',
          style: {
            fontSize: '12px',
            fontWeight: 600,
          },
        },
      },
      grid: {
        show: true,
        borderColor: '#EAEAEA',
        strokeDashArray: 4,
      },
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'center',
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
        name: 'Revenue',
        data: values1,
      },
    ];
    return { options, series };
  };

  const chart1Config = ActiveVsInactiveSubscriptionsChartOptions();
  // const chart2Config = ProductUsageByTenantsChartOptions();
  const chart3Config = ResourceConsumptionByTenantsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Active vs Inactive subscriptions',
      chartType: 'pie',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['pie'],
    },
    // 2: {
    //   id: 2,
    //   title: 'Product Usage by tenants',
    //   chartType: 'bar',
    //   options: chart2Config?.options,
    //   series: chart2Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
    3: {
      id: 3,
      title: 'Resource Consumption by tenants',
      chartType: 'bar',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    4: {
      id: 4,
      title: 'Global Tenants Location',
      chartType: 'map',
      // options: {},
      // series: [],
      locationData: apiChart4?.data,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Tenant Summary"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default TenantSummary;
