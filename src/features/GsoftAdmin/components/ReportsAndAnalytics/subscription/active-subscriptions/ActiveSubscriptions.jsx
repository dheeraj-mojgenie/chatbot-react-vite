import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function ActiveSubscriptions({ setToastAction }) {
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

  const apiChart2 = {
    series: [
      {
        name: 'Active Subscription over time',
        data: [
          { label: 'Jan', value: 3 },
          { label: 'Feb', value: 4 },
          { label: 'Mar', value: 5 },
          { label: 'Apr', value: 6 },
          { label: 'May', value: 7 },
          { label: 'Jun', value: 8 },
          { label: 'Jul', value: 9 },
          { label: 'Aug', value: 10 },
          { label: 'Sept', value: 7 },
          { label: 'Oct', value: 4 },
          { label: 'Nov', value: 6 },
          { label: 'Dec', value: 3 },
        ],
      },
      {
        name: 'Active Subscription over time',
        data: [
          { label: 'Jan', value: 3 },
          { label: 'Feb', value: 4 },
          { label: 'Mar', value: 5 },
          { label: 'Apr', value: 6 },
          { label: 'May', value: 7 },
          { label: 'Jun', value: 8 },
          { label: 'Jul', value: 9 },
          { label: 'Aug', value: 10 },
          { label: 'Sept', value: 7 },
          { label: 'Oct', value: 4 },
          { label: 'Nov', value: 6 },
          { label: 'Dec', value: 3 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Active vs Inactive subscriptions',
        data: [
          { label: '4 Weeks', value: 9788 },
          { label: '1 Month', value: 8443 },
          { label: '8 Month', value: 3855 },
          { label: '2 Month', value: 2520 },
          { label: '6 Month', value: 664 },
        ],
      },
    ],
  };

  const apiChart4 = {
    series: [
      {
        name: 'Active vs Inactive subscriptions',
        data: [
          { label: 'Business Plan', value: 22 },
          { label: 'Professional Plan', value: 18 },
          { label: 'Enterprise Plan', value: 15 },
          { label: 'Essential Plan', value: 15 },
          { label: 'Growth Plan', value: 10 },
          { label: 'Series-6', value: 20 },
        ],
      },
    ],
  };

  const ActiveVsInactiveSubscriptionsChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'pie',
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

  const ActiveSubscriptionOverTimeChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart2);
    const options = {
      chart: {
        type: 'bar',
        stacked: false,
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
      colors: ['#9DCDFF', '#9328FF'],
      stroke: {
        width: [2, 2],
        curve: 'straight',
      },
      markers: {
        size: 2,
        shape: 'circle',
        strokeWidth: 2,
        strokeColors: '#800080',
        fillOpacity: 1,
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'No. of Subscriptions',
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
    };
    const series = [
      {
        name: 'Active Subscriptions',
        type: 'column',
        data: values1,
      },
      {
        name: 'Subscription trend',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const SubscriptionRenewalSchedulesChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart3);
    const options = {
      chart: {
        type: 'donut',
      },
      labels,
      colors: ['#E88D8D', '#FBC9A7', '#A1775C', '#D8B98B', '#FFCC99'],
      legend: {
        position: 'right',
        markers: {
          radius: 12,
        },
        labels: {
          colors: '#333',
        },
        itemMargin: {
          vertical: 5,
        },
      },
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              total: {
                show: true,
                label: 'Active Subscriptions',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                fontWeight: 400,
                color: '#333',
                formatter: () => '26,430',
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
    };
    const series = values1;
    return { options, series };
  };

  const ActivePlansByUsageChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart4);
    const options = {
      chart: {
        type: 'donut',
      },
      labels,
      colors: ['#FDDDD4', '#FFB37A', '#D8B98B', '#A1775C', '#FFC999'],
      states: {
        hover: {
          filter: {
            type: 'darken',
            value: 0.15,
          },
        },
        active: {
          filter: {
            type: 'none',
          },
        },
      },
      fill: {
        opacity: 1,
      },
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
    };
    const series = values1;
    return { options, series };
  };

  const chart1Config = ActiveVsInactiveSubscriptionsChartOptions();
  const chart2Config = ActiveSubscriptionOverTimeChartOptions();
  const chart3Config = SubscriptionRenewalSchedulesChartOptions();
  const chart4Config = ActivePlansByUsageChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Active vs Inactive subscriptions',
      chartType: 'pie',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['pie'],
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
      title: 'Subscription Renewal Schedules',
      chartType: 'donut',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['donut'],
    },
    4: {
      id: 4,
      title: 'Active Plans By Usage %',
      chartType: 'donut',
      options: chart4Config?.options,
      series: chart4Config?.series,
      onlyAllowChart: ['donut'],
    },
  };

  return (
    <ChartSetup title="Vendor Cost" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default ActiveSubscriptions;
