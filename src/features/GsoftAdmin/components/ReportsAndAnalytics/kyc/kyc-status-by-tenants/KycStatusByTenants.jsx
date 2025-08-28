import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function KycStatusByTenants({ setToastAction }) {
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
        name: 'Number of Tenants',
        data: [
          { label: '0/4 KYC', value: 20 },
          { label: '1/4 KYC', value: 25 },
          { label: '2/4 KYC', value: 17 },
          { label: '3/4 KYC', value: 18 },
          { label: '4/4 KYC', value: 26 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'KYC Completed Tenants',
        data: [
          { label: 'Jan', value: 80 },
          { label: 'Feb', value: 70 },
          { label: 'Mar', value: 75 },
          { label: 'Apr', value: 95 },
          { label: 'May', value: 100 },
          { label: 'Jun', value: 90 },
          { label: 'Jul', value: 60 },
          { label: 'Aug', value: 85 },
          { label: 'Sept', value: 95 },
          { label: 'Oct', value: 110 },
          { label: 'Nov', value: 150 },
          { label: 'Dec', value: 120 },
        ],
      },
      {
        name: 'Completion trend',
        data: [
          { label: 'Jan', value: 90 },
          { label: 'Feb', value: 80 },
          { label: 'Mar', value: 85 },
          { label: 'Apr', value: 80 },
          { label: 'May', value: 105 },
          { label: 'Jun', value: 110 },
          { label: 'Jul', value: 100 },
          { label: 'Aug', value: 70 },
          { label: 'Sept', value: 90 },
          { label: 'Oct', value: 100 },
          { label: 'Nov', value: 120 },
          { label: 'Dec', value: 160 },
        ],
      },
    ],
  };

  const KycStatusByTenantsChartOptions = () => {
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
          horizontal: false,
          columnWidth: '50%',
          borderRadius: 0,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        showForSingleSeries: 'true',
        position: 'top',
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Tenants',
          style: { fontSize: '12px', fontWeight: 'normal' },
        },
      },
      colors: ['#a2e2e2'],
    };
    const series = [
      {
        name: 'Number of Tenants',
        data: values1,
      },
    ];
    return { options, series };
  };

  const KycHandledFromTenantsChartOptions = () => {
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
      stroke: {
        width: [0, 3],
        curve: 'straight',
      },
      plotOptions: {
        bar: {
          columnWidth: '50%',
          borderRadius: 0,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'No Of Tenants',
          style: { fontSize: '14px', fontWeight: 'bold' },
        },
      },
      colors: ['#a2d5f2', '#8a2be2'],
      markers: {
        size: 4,
        colors: ['#8a2be2'],
      },
    };

    const series = [
      {
        name: 'KYC Completed Tenants',
        type: 'bar',
        data: values1,
      },
      {
        name: 'Completion trend',
        type: 'line',
        data: values2,
      },
    ];
    return { options, series };
  };

  const chart1Config = KycStatusByTenantsChartOptions();
  const chart2Config = KycHandledFromTenantsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'KYC Status by Tenants',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'KYC Handled from tenants',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="KYC Status by Tenants"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default KycStatusByTenants;
