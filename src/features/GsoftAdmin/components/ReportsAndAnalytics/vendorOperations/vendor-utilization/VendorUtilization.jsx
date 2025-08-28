import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function VendorUtilization({ setToastAction }) {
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
          { label: 'Vendor - 1', value: 40 },
          { label: 'Vendor - 2', value: 30 },
          { label: 'Vendor - 3', value: 30 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Vendor - 1',
        data: [
          { label: 'Vendor - 1', value: 450 },
          { label: 'Vendor - 2', value: 0 },
          { label: 'Vendor - 3', value: 0 },
        ],
      },
      {
        name: 'Vendor - 2',
        data: [
          { label: 'Vendor - 1', value: 0 },
          { label: 'Vendor - 2', value: 620 },
          { label: 'Vendor - 3', value: 0 },
        ],
      },
      {
        name: 'Vendor - 3',
        data: [
          { label: 'Vendor - 1', value: 0 },
          { label: 'Vendor - 2', value: 0 },
          { label: 'Vendor - 3', value: 230 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Vendor - 1',
        data: [
          { label: 'Vendor - 1', value: 450 },
          { label: 'Vendor - 2', value: 0 },
          { label: 'Vendor - 3', value: 0 },
        ],
      },
      {
        name: 'Vendor - 2',
        data: [
          { label: 'Vendor - 1', value: 0 },
          { label: 'Vendor - 2', value: 620 },
          { label: 'Vendor - 3', value: 0 },
        ],
      },
      {
        name: 'Vendor - 3',
        data: [
          { label: 'Vendor - 1', value: 0 },
          { label: 'Vendor - 2', value: 0 },
          { label: 'Vendor - 3', value: 230 },
        ],
      },
    ],
  };

  const CallDistributionByVendorWiseChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'donut',
      },
      labels,
      colors: ['#FFDAB9', '#8B5E3C', '#FFE4C4'],
      legend: {
        position: 'right',
        markers: {
          radius: 4,
        },
        itemMargin: {
          vertical: 5,
        },
      },
      dataLabels: {
        enabled: true,
        formatter: (val) => `${val.toFixed(2)}%`,
      },
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: true,
              total: {
                show: true,
                label: 'Total Calls',
                fontSize: '14px',
                fontWeight: 400,
                color: '#666',
                formatter: () => '2000',
              },
            },
          },
        },
      },
      stroke: {
        show: false,
      },
      fill: {
        opacity: 1,
      },
      states: {
        hover: {
          filter: {
            type: 'darken',
            value: 0.2,
          },
        },
      },
    };
    const series = values1;
    return { options, series };
  };

  const CallPerformedByVendorChartOptions = () => {
    const { labels, values1, values2, values3 } = extractChartData(apiChart2);
    const options = {
      chart: {
        id: 'vendor-bar-chart',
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
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      colors: ['#7D7DC0', '#88CDD3', '#D5D57B'],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '90%',
        },
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Number Of Calls',
        },
      },
      grid: {
        borderColor: '#E0E0E0',
      },
    };
    const series = [
      {
        name: 'Vendor - 1',
        data: values1,
        color: '#7D7DC0',
      },
      {
        name: 'Vendor - 2',
        data: values2,
        color: '#88CDD3',
      },
      {
        name: 'Vendor - 3',
        data: values3,
        color: '#D5D57B',
      },
    ];
    return { options, series };
  };

  const VendorUsageByTenantChartOptions = () => {
    const { labels, values1, values2, values3 } = extractChartData(apiChart3);
    const options = {
      chart: {
        id: 'vendor-bar-chart',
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
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      colors: ['#7D7DC0', '#88CDD3', '#D5D57B'],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '90%',
        },
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Number Of Calls',
        },
      },
      grid: {
        borderColor: '#E0E0E0',
      },
    };
    const series = [
      {
        name: 'Vendor - 1',
        data: values1,
        color: '#7D7DC0',
      },
      {
        name: 'Vendor - 2',
        data: values2,
        color: '#88CDD3',
      },
      {
        name: 'Vendor - 3',
        data: values3,
        color: '#D5D57B',
      },
    ];
    return { options, series };
  };

  const chart1Config = CallDistributionByVendorWiseChartOptions();
  const chart2Config = CallPerformedByVendorChartOptions();
  const chart3Config = VendorUsageByTenantChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Call Distribution by vendor wise',
      chartType: 'donut',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['donut'],
    },
    2: {
      id: 2,
      title: 'Call Performed by vendor',
      chartType: 'bar',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    3: {
      id: 3,
      title: 'Vendor usage by tenant',
      chartType: 'bar',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="KYC Status Overview"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
      vendorTypeTab
    />
  );
}

export default VendorUtilization;
