import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function VendorCost({ setToastAction }) {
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
        name: 'Vendor Cost',
        data: [
          { label: 'Vendor - 1', value: 45000 },
          { label: 'Vendor - 2', value: 60000 },
          { label: 'Vendor - 3', value: 20000 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Revenue',
        data: [
          { label: 'Vendor - 1', value: 50000 },
          { label: 'Vendor - 2', value: 65000 },
          { label: 'Vendor - 3', value: 70000 },
        ],
      },
      {
        name: 'Trend',
        data: [
          { label: 'Vendor - 1', value: 50000 },
          { label: 'Vendor - 2', value: 65000 },
          { label: 'Vendor - 3', value: 70000 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Revenue',
        data: [
          { label: 'Vendor - 1', value: 50000 },
          { label: 'Vendor - 2', value: 45000 },
          { label: 'Vendor - 3', value: 70000 },
        ],
      },
      {
        name: 'Trend',
        data: [
          { label: 'Vendor - 1', value: 50000 },
          { label: 'Vendor - 2', value: 45000 },
          { label: 'Vendor - 3', value: 70000 },
        ],
      },
    ],
  };

  const VendorCostChartOptions = () => {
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
        horizontalAlign: 'center',
        fontSize: '13px',
        fontWeight: 'normal',
      },
      xaxis: {
        categories: labels,
        labels: {
          style: {
            fontSize: '12px',
            fontWeight: 'bold',
          },
        },
      },
      yaxis: {
        title: {
          text: 'Amount',
          style: { fontSize: '11px', fontWeight: 'bold' },
        },
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
      },
      colors: ['#8080C0', '#80CFCF', '#D9D98F'],
    };
    const series = [
      {
        name: 'Cost',
        data: values1,
      },
    ];
    return { options, series };
  };

  const RevenueGeneratedByVendorsChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart2);
    const options = {
      chart: {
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
          columnWidth: '50%',
          distributed: true,
        },
      },
      stroke: {
        width: [0, 2],
        colors: ['#00CCFF'],
      },
      markers: {
        size: 5,
        colors: '#00CCFF',
        strokeColors: '#00CCFF',
        strokeWidth: 2,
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
      colors: ['#7F82D3', '#80CFCF', '#CFD685'],
    };
    const series = [
      {
        name: 'Revenue',
        type: 'bar',
        data: values1,
      },
      {
        name: 'Trend',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const ProfitGainedByVendorsChartOptions = () => {
    const { labels, values1, values2 } = extractChartData(apiChart3);
    const options = {
      chart: {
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
          columnWidth: '50%',
          distributed: true,
        },
      },
      stroke: {
        width: [0, 2],
        colors: ['#00CCFF'],
      },
      markers: {
        size: 5,
        colors: '#00CCFF',
        strokeColors: '#00CCFF',
        strokeWidth: 2,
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
      colors: ['#7F82D3', '#80CFCF', '#CFD685'],
    };
    const series = [
      {
        name: 'Revenue',
        type: 'bar',
        data: values1,
      },
      {
        name: 'Trend',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const chart1Config = VendorCostChartOptions();
  const chart2Config = RevenueGeneratedByVendorsChartOptions();
  const chart3Config = ProfitGainedByVendorsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Vendor Cost',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Revenue Generated by vendors',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    3: {
      id: 3,
      title: 'Profit Gained by Vendors',
      chartType: 'line',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Vendor Cost"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
      vendorTypeTab
    />
  );
}

export default VendorCost;
