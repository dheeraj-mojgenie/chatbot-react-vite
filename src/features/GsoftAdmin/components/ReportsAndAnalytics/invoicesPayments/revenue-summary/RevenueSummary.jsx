import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function RevenueSummary({ setToastAction }) {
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
        name: 'Revenue Generated',
        data: [
          { label: 'Jan', value: 60000 },
          { label: 'Feb', value: 58000 },
          { label: 'Mar', value: 55000 },
          { label: 'Apr', value: 50000 },
          { label: 'May', value: 70000 },
          { label: 'Jun', value: 48000 },
          { label: 'Jul', value: 62000 },
          { label: 'Aug', value: 59000 },
          { label: 'Sept', value: 51000 },
          { label: 'Oct', value: 56000 },
          { label: 'Nov', value: 64000 },
          { label: 'Dec', value: 72000 },
        ],
      },
      {
        name: 'Revenue Trend',
        data: [
          { label: 'Jan', value: 65000 },
          { label: 'Feb', value: 60000 },
          { label: 'Mar', value: 57000 },
          { label: 'Apr', value: 52000 },
          { label: 'May', value: 75000 },
          { label: 'Jun', value: 50000 },
          { label: 'Jul', value: 65000 },
          { label: 'Aug', value: 60000 },
          { label: 'Sept', value: 53000 },
          { label: 'Oct', value: 58000 },
          { label: 'Nov', value: 66000 },
          { label: 'Dec', value: 75000 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Transaction By Product wise',
        data: [
          { label: 'Starstruck Solutions', value: 34000 },
          { label: 'FutureDrive', value: 25000 },
          { label: 'BeyondTech', value: 22000 },
          { label: 'Digital Controlz', value: 20000 },
          { label: 'NovaCore Systems', value: 14000 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Transaction By Product wise',
        data: [
          { label: 'Call', value: 80_000 },
          { label: 'SMS', value: 70_000 },
          { label: 'Purchase', value: 50_000 },
          { label: 'Subscription', value: 65_000 },
          { label: 'Others', value: 30_000 },
        ],
      },
    ],
  };

  const apiChart4 = {
    series: [
      {
        name: 'Previous Year',
        data: [
          { label: 'Jan', value: 20000 },
          { label: 'Feb', value: 30000 },
          { label: 'Mar', value: 40000 },
          { label: 'Apr', value: 45000 },
          { label: 'May', value: 50000 },
          { label: 'Jun', value: 35000 },
          { label: 'Jul', value: 40000 },
          { label: 'Aug', value: 45000 },
          { label: 'Sept', value: 50000 },
          { label: 'Oct', value: 47000 },
          { label: 'Nov', value: 52000 },
          { label: 'Dec', value: 55000 },
        ],
      },
      {
        name: 'Current Year',
        data: [
          { label: 'Jan', value: 35000 },
          { label: 'Feb', value: 45000 },
          { label: 'Mar', value: 55000 },
          { label: 'Apr', value: 50000 },
          { label: 'May', value: 48000 },
          { label: 'Jun', value: 47000 },
          { label: 'Jul', value: 52000 },
          { label: 'Aug', value: 55000 },
          { label: 'Sept', value: 60000 },
          { label: 'Oct', value: 53000 },
          { label: 'Nov', value: 51000 },
          { label: 'Dec', value: 62000 },
        ],
      },
    ],
  };

  const RevenueBreakdownChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'line',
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
      stroke: {
        width: [0, 3],
        curve: 'straight',
      },
      markers: {
        size: 5,
        shape: 'circle',
        colors: ['#FB8C00'],
      },
      plotOptions: {
        bar: {
          columnWidth: '40%',
        },
      },
      colors: ['#A5D6A7', '#FB8C00'],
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
      },
      yaxis: {
        title: {
          text: 'Revenue',
        },
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
      },
    };
    const series = [
      {
        name: 'Revenue Generated',
        type: 'column',
        data: values1,
      },
      {
        name: 'Revenue Trend',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const TopTenantsByRevenueChartOptions = () => {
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
      colors: ['#D9A86C'],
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
        name: 'Revenue',
        data: values1,
      },
    ];
    return { options, series };
  };

  const RevenueGainedByResourcesChartOptions = () => {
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
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Amount',
          style: {
            fontSize: '12px',
            fontWeight: 'bold',
          },
        },
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
      },
      colors: ['#8A5EBE', '#64C2F5', '#6E8EF8', '#39B2C7', '#F7C873'],
      dataLabels: {
        enabled: false,
      },
      plotOptions: {
        bar: {
          distributed: true,
          columnWidth: '45%',
        },
      },
      legend: {
        show: false,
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

  const RevenueTrendsCurrentVsPreviousChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart4);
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
        size: 5,
      },
      colors: ['#54C8FD', '#1E3A8A'],
      grid: {
        show: true,
        borderColor: '#E0E0E0',
        strokeDashArray: 4,
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: true,
          },
        },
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
      },
      yaxis: {
        title: {
          text: 'Revenue',
        },
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
      },
    };
    const series = [
      {
        name: 'Previous Year',
        data: values1,
      },
      {
        name: 'Current Year',
        data: values2,
      },
    ];
    return { options, series };
  };

  const chart1Config = RevenueBreakdownChartOptions();
  const chart2Config = TopTenantsByRevenueChartOptions();
  const chart3Config = RevenueGainedByResourcesChartOptions();
  const chart4Config = RevenueTrendsCurrentVsPreviousChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Revenue Breakdown',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Top Tenants by Revenue',
      chartType: 'bar',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    3: {
      id: 3,
      title: 'Revenue Gained by resources',
      chartType: 'bar',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    4: {
      id: 4,
      title: 'Revenue Trends Current vs Previous',
      chartType: 'line',
      options: chart4Config?.options,
      series: chart4Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Revenue Summary"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default RevenueSummary;
