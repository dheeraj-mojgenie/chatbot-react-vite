import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function VendorCostByTenants({ setToastAction }) {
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
        name: 'Total Vendor Cost by tenants',
        data: [
          { label: 'Vendor - 1', value: 45 },
          { label: 'Vendor - 2', value: 65 },
          { label: 'Vendor - 3', value: 20 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Total Vendor Cost by tenants',
        data: [
          { label: 'Jan', value: 4000 },
          { label: 'Feb', value: 4500 },
          { label: 'Mar', value: 5000 },
          { label: 'Apr', value: 5200 },
          { label: 'May', value: 4800 },
          { label: 'Jun', value: 4300 },
          { label: 'Jul', value: 6000 },
          { label: 'Aug', value: 6200 },
          { label: 'Sept', value: 5500 },
          { label: 'Oct', value: 5800 },
          { label: 'Nov', value: 6100 },
          { label: 'Dec', value: 6500 },
        ],
      },
      {
        name: 'Actual vs Billed Minutes by Tenants',
        data: [
          { label: 'Jan', value: 4800 },
          { label: 'Feb', value: 5300 },
          { label: 'Mar', value: 5800 },
          { label: 'Apr', value: 5700 },
          { label: 'May', value: 5000 },
          { label: 'Jun', value: 5200 },
          { label: 'Jul', value: 6200 },
          { label: 'Aug', value: 6500 },
          { label: 'Sept', value: 6000 },
          { label: 'Oct', value: 6700 },
          { label: 'Nov', value: 6900 },
          { label: 'Dec', value: 7200 },
        ],
      },
    ],
  };

  const TotalVendorCostByTenantsChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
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
        labels: {
          formatter: (value) => `${value}K`,
        },
        title: {
          text: 'Cost',
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
        labels: {
          colors: '#333',
        },
      },
      colors: ['#8080D7', '#80D7D7', '#D7D780'],
      plotOptions: {
        bar: {
          distributed: true,
          dataLabels: {
            position: 'top',
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
    };
    const series = [
      {
        name: 'Cost',
        data: values1,
      },
    ];
    return { options, series };
  };

  const ActualVsBilledMinutesByTenantsChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart2);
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
      xaxis: {
        categories: labels,
        title: {},
      },
      yaxis: {
        labels: {
          formatter: (value) => `${value}K`,
        },
        title: {
          text: 'Minutes',
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
        labels: {
          colors: '#333',
        },
      },
      colors: ['#28A745', '#007BFF'],
      stroke: {
        width: 2,
        curve: 'straight',
      },
      markers: {
        size: 5,
      },
    };
    const series = [
      {
        name: 'Actual Minute',
        data: values1,
      },
      {
        name: 'Billed Minute',
        data: values2,
      },
    ];
    return { options, series };
  };

  const chart1Config = TotalVendorCostByTenantsChartOptions();
  const chart2Config = ActualVsBilledMinutesByTenantsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Total Vendor Cost by tenants',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Actual vs Billed Minutes by Tenants',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Vendor Cost By Tenants"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
      vendorTypeTab
    />
  );
}

export default VendorCostByTenants;
