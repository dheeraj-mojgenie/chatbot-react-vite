import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function VendorUtilizationByTenants({ setToastAction }) {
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
        name: 'Call Performed by vendor',
        data: [
          { label: 'Vendor - 1', value: 500 },
          { label: 'Vendor - 2', value: 650 },
          { label: 'Vendor - 3', value: 220 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Vendor usage by tenant',
        data: [
          { label: 'Vendor - 1', value: 450 },
          { label: 'Vendor - 2', value: 650 },
          { label: 'Vendor - 3', value: 200 },
        ],
      },
    ],
  };

  const CallDistributionByVendorChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'donut',
        id: `chart-${Math.random().toString(36).substr(2, 9)}`,
        toolbar: {
          show: true,
          tools: {
            download: true,
          },
        },
      },
      labels,
      colors: ['#FED7D7', '#A17858', '#FEC89A'],
      dataLabels: {
        enabled: true,
        formatter: (val) => `${val.toFixed(2)}%`,
      },
      legend: {
        position: 'right',
        labels: {
          colors: '#333',
        },
        itemMargin: {
          vertical: 8,
        },
      },
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              total: {
                show: true,
                label: 'Total Calls',
                formatter: () => '2000',
                color: '#333',
              },
            },
          },
        },
      },
      tooltip: {
        enabled: true,
        theme: 'dark',
        style: {
          fontSize: '14px',
        },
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
    const { labels, values1 } = extractChartData(apiChart2);
    const options = {
      chart: {
        type: 'bar',
        height: 300,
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
          columnWidth: '50%',
          distributed: true,
        },
      },
      colors: ['#7E7EDB', '#7ECEDB', '#D4D98A'],
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
        fontSize: '12px',
        fontWeight: 400,
      },
      xaxis: {
        categories: labels,
        title: {
          text: '',
        },
      },
      yaxis: {
        title: {
          text: 'Number Of Calls',
          style: {
            fontSize: '12px',
            fontWeight: 400,
            color: '#333',
          },
        },
      },
      grid: {
        show: true,
        borderColor: '#EAEAEA',
        strokeDashArray: 4,
      },
    };
    const series = [
      {
        name: 'Calls',
        data: values1,
      },
    ];
    return { options, series };
  };

  const VendorUsageByTenantChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart3);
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
          columnWidth: '50%',
          distributed: true,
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
          text: 'Number Of Tenants',
          style: {
            fontSize: '12px',
            fontWeight: 'bold',
          },
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
        labels: {
          colors: '#333',
        },
      },
      colors: ['#8481D4', '#87D2D3', '#D7DA89'],
    };
    const series = [
      {
        name: 'Calls',
        data: values1,
      },
    ];
    return { options, series };
  };

  const chart1Config = CallDistributionByVendorChartOptions();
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
      title="Vendor Utilization By Tenants"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
      vendorTypeTab
    />
  );
}

export default VendorUtilizationByTenants;
