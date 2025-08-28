import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function AgingReport({ setToastAction }) {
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
        name: 'Payment delay',
        data: [
          { label: 'Jan', value: 3 },
          { label: 'Feb', value: 3 },
          { label: 'Mar', value: 2 },
          { label: 'Apr', value: 4 },
          { label: 'May', value: 4.5 },
          { label: 'Jun', value: 3.5 },
          { label: 'Jul', value: 4 },
          { label: 'Aug', value: 4.2 },
          { label: 'Sept', value: 2.5 },
          { label: 'Oct', value: 5 },
          { label: 'Nov', value: 5 },
          { label: 'Dec', value: 4 },
        ],
      },
      {
        name: 'Average Payment delay',
        data: [
          { label: 'Jan', value: 2 },
          { label: 'Feb', value: 1.5 },
          { label: 'Mar', value: 2 },
          { label: 'Apr', value: 2.2 },
          { label: 'May', value: 2.3 },
          { label: 'Jun', value: 2.5 },
          { label: 'Jul', value: 2.8 },
          { label: 'Aug', value: 2.4 },
          { label: 'Sept', value: 2 },
          { label: 'Oct', value: 3 },
          { label: 'Nov', value: 2.8 },
          { label: 'Dec', value: 3.2 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Payment delay',
        data: [
          { label: 'Jan', value: 30 },
          { label: 'Feb', value: 28 },
          { label: 'Mar', value: 35 },
          { label: 'Apr', value: 50 },
          { label: 'May', value: 40 },
          { label: 'Jun', value: 60 },
          { label: 'Jul', value: 30 },
          { label: 'Aug', value: 55 },
          { label: 'Sept', value: 40 },
          { label: 'Oct', value: 45 },
          { label: 'Nov', value: 60 },
          { label: 'Dec', value: 35 },
        ],
      },
      {
        name: 'Average Payment delay',
        data: [
          { label: 'Jan', value: 25 },
          { label: 'Feb', value: 24 },
          { label: 'Mar', value: 32 },
          { label: 'Apr', value: 45 },
          { label: 'May', value: 30 },
          { label: 'Jun', value: 65 },
          { label: 'Jul', value: 40 },
          { label: 'Aug', value: 60 },
          { label: 'Sept', value: 45 },
          { label: 'Oct', value: 50 },
          { label: 'Nov', value: 50 },
          { label: 'Dec', value: 20 },
        ],
      },
    ],
  };

  const AveragePaymentDelayChartOptions = () => {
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
        curve: 'straight',
        width: [0, 2],
      },
      markers: {
        size: 5,
      },
      colors: ['#F7C6A1', '#E60000'],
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
          text: 'Payment Delay (In Days)',
        },
      },
    };
    const series = [
      {
        name: 'Payment delay',
        type: 'column',
        data: values1,
      },
      {
        name: 'Average Payment delay',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const TenantChurnRateChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart2);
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
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Number Of Tenants',
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
        labels: {
          colors: '#333',
        },
      },
      stroke: {
        width: [0, 3],
        curve: 'straight',
      },
      plotOptions: {
        bar: {
          columnWidth: '50%',
        },
      },
      markers: {
        size: 4,
        colors: ['#FF3B30'],
        strokeWidth: 1,
        strokeColors: '#fff',
      },
      colors: ['#FECACA', '#FF3B30'],
      dataLabels: {
        enabled: false,
      },
    };
    const series = [
      {
        name: 'Payment delay',
        type: 'column',
        data: values1,
      },
      {
        name: 'Average Payment delay',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const chart1Config = AveragePaymentDelayChartOptions();
  const chart2Config = TenantChurnRateChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Average payment delay',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Tenant Churn Rate',
      chartType: 'bar',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup title="Aging Report" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default AgingReport;
