import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function SubscriptionPlanChange({ setToastAction }) {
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
        name: 'Essential Plan',
        data: [
          { label: 'January', value: 30000 },
          { label: 'February', value: 50000 },
          { label: 'March', value: 20000 },
          { label: 'April', value: 25000 },
          { label: 'May', value: 60000 },
          { label: 'June', value: 35000 },
          { label: 'July', value: 40000 },
          { label: 'August', value: 45000 },
          { label: 'September', value: 50000 },
          { label: 'October', value: 55000 },
          { label: 'November', value: 25000 },
          { label: 'December', value: 30000 },
        ],
      },
      {
        name: 'Growth Plan',
        data: [
          { label: 'January', value: 40000 },
          { label: 'February', value: 60000 },
          { label: 'March', value: 30000 },
          { label: 'April', value: 35000 },
          { label: 'May', value: 70000 },
          { label: 'June', value: 45000 },
          { label: 'July', value: 50000 },
          { label: 'August', value: 55000 },
          { label: 'September', value: 60000 },
          { label: 'October', value: 65000 },
          { label: 'November', value: 35000 },
          { label: 'December', value: 40000 },
        ],
      },
      {
        name: 'Business Plan',
        data: [
          { label: 'January', value: 20000 },
          { label: 'February', value: 30000 },
          { label: 'March', value: 15000 },
          { label: 'April', value: 20000 },
          { label: 'May', value: 40000 },
          { label: 'June', value: 25000 },
          { label: 'July', value: 30000 },
          { label: 'August', value: 35000 },
          { label: 'September', value: 40000 },
          { label: 'October', value: 45000 },
          { label: 'November', value: 20000 },
          { label: 'December', value: 25000 },
        ],
      },
      {
        name: 'Professional Plan',
        data: [
          { label: 'January', value: 25000 },
          { label: 'February', value: 45000 },
          { label: 'March', value: 20000 },
          { label: 'April', value: 30000 },
          { label: 'May', value: 55000 },
          { label: 'June', value: 40000 },
          { label: 'July', value: 45000 },
          { label: 'August', value: 50000 },
          { label: 'September', value: 55000 },
          { label: 'October', value: 60000 },
          { label: 'November', value: 30000 },
          { label: 'December', value: 35000 },
        ],
      },
      {
        name: 'Enterprise Plan',
        data: [
          { label: 'January', value: 35000 },
          { label: 'February', value: 55000 },
          { label: 'March', value: 25000 },
          { label: 'April', value: 40000 },
          { label: 'May', value: 65000 },
          { label: 'June', value: 50000 },
          { label: 'July', value: 55000 },
          { label: 'August', value: 60000 },
          { label: 'September', value: 65000 },
          { label: 'October', value: 70000 },
          { label: 'November', value: 40000 },
          { label: 'December', value: 45000 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Payment delay',
        data: [
          { label: 'Business Plan', value: 22 },
          { label: 'Professional Plan', value: 18 },
          { label: 'Enterprise Plan', value: 15 },
          { label: 'Essential Plan', value: 15 },
          { label: 'Growth Plan', value: 10 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Upgrade',
        data: [
          { label: 'Jan', value: 100 },
          { label: 'Feb', value: 120 },
          { label: 'Mar', value: 140 },
          { label: 'Apr', value: 130 },
          { label: 'May', value: 125 },
          { label: 'Jun', value: 135 },
          { label: 'Jul', value: 145 },
          { label: 'Aug', value: 150 },
          { label: 'Sept', value: 170 },
          { label: 'Oct', value: 155 },
          { label: 'Nov', value: 160 },
          { label: 'Dec', value: 190 },
        ],
      },
      {
        name: 'Downgrade',
        data: [
          { label: 'Jan', value: 50 },
          { label: 'Feb', value: 55 },
          { label: 'Mar', value: 60 },
          { label: 'Apr', value: 58 },
          { label: 'May', value: 52 },
          { label: 'Jun', value: 65 },
          { label: 'Jul', value: 70 },
          { label: 'Aug', value: 70 },
          { label: 'Sept', value: 75 },
          { label: 'Oct', value: 65 },
          { label: 'Nov', value: 68 },
          { label: 'Dec', value: 70 },
        ],
      },
    ],
  };

  const AveragePaymentDelayChartOptions = () => {
    const { labels, values1, values2, values3, values4, values5 } = extractChartData(apiChart1);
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
          horizontal: false,
          columnWidth: '40%',
          barHeight: '100%',
          grouped: true,
          borderRadius: 0,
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
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
        title: {
          text: 'Revenue',
          style: { fontSize: '14px', fontWeight: 'bold' },
        },
      },
      colors: ['#49a0f6', '#163b60', '#43c6f3', '#9582e7', '#e7b182'],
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

  const ActivePlansByUsageChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart2);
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

  const PlanUpgradesDowngradesTrendsChartOptions = () => {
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
      },
      legend: {
        position: 'top',
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Tenants',
          style: { fontSize: '14px', fontWeight: 'bold' },
        },
      },
      colors: ['#1f4e78', '#f28c28'],
    };
    const series = [
      {
        name: 'Upgrade',
        data: values1,
      },
      {
        name: 'Downgrade',
        data: values2,
      },
    ];
    return { options, series };
  };

  const chart1Config = AveragePaymentDelayChartOptions();
  const chart2Config = ActivePlansByUsageChartOptions();
  const chart3Config = PlanUpgradesDowngradesTrendsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Revenue gained by plans',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Active Plans By Usage %',
      chartType: 'donut',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['donut'],
    },
    3: {
      id: 3,
      title: 'Plan Upgrades & Downgrades Trends',
      chartType: 'line',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Subscription & Plan Change"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default SubscriptionPlanChange;
