import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function ResourceUsageByTenants({ setToastAction }) {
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
        name: 'Call',
        data: [
          { label: 'StoneTruck Solutions', value: 300 },
          { label: 'Nanotech Systems', value: 200 },
          { label: 'Digital Contracts', value: 250 },
          { label: 'MagnaCore', value: 270 },
          { label: 'Hyperbotics', value: 220 },
          { label: 'Pixel Sharp', value: 150 },
          { label: 'Cody Fisher', value: 300 },
          { label: 'BeyondTech', value: 180 },
          { label: 'Electronix Systems', value: 220 },
          { label: 'ZenByte', value: 230 },
        ],
      },
      {
        name: 'DID Number',
        data: [
          { label: 'StoneTruck Solutions', value: 100 },
          { label: 'Nanotech Systems', value: 300 },
          { label: 'Digital Contracts', value: 250 },
          { label: 'MagnaCore', value: 200 },
          { label: 'Hyperbotics', value: 150 },
          { label: 'Pixel Sharp', value: 300 },
          { label: 'Cody Fisher', value: 100 },
          { label: 'BeyondTech', value: 220 },
          { label: 'Electronix Systems', value: 180 },
          { label: 'ZenByte', value: 140 },
        ],
      },
      {
        name: 'SMS',
        data: [
          { label: 'StoneTruck Solutions', value: 200 },
          { label: 'Nanotech Systems', value: 250 },
          { label: 'Digital Contracts', value: 230 },
          { label: 'MagnaCore', value: 270 },
          { label: 'Hyperbotics', value: 180 },
          { label: 'Pixel Sharp', value: 120 },
          { label: 'Cody Fisher', value: 210 },
          { label: 'BeyondTech', value: 300 },
          { label: 'Electronix Systems', value: 250 },
          { label: 'ZenByte', value: 190 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Calls',
        data: [
          { label: 'Jan', value: 180 },
          { label: 'Feb', value: 100 },
          { label: 'Mar', value: 90 },
          { label: 'Apr', value: 120 },
          { label: 'May', value: 150 },
          { label: 'Jun', value: 130 },
          { label: 'Jul', value: 100 },
          { label: 'Aug', value: 140 },
          { label: 'Sept', value: 110 },
          { label: 'Oct', value: 160 },
          { label: 'Nov', value: 130 },
          { label: 'Dec', value: 150 },
        ],
      },
      {
        name: 'DID Number',
        data: [
          { label: 'Jan', value: 80 },
          { label: 'Feb', value: 90 },
          { label: 'Mar', value: 85 },
          { label: 'Apr', value: 60 },
          { label: 'May', value: 70 },
          { label: 'Jun', value: 75 },
          { label: 'Jul', value: 90 },
          { label: 'Aug', value: 95 },
          { label: 'Sept', value: 100 },
          { label: 'Oct', value: 50 },
          { label: 'Nov', value: 65 },
          { label: 'Dec', value: 75 },
        ],
      },
      {
        name: 'SMS',
        data: [
          { label: 'Jan', value: 50 },
          { label: 'Feb', value: 60 },
          { label: 'Mar', value: 55 },
          { label: 'Apr', value: 70 },
          { label: 'May', value: 85 },
          { label: 'Jun', value: 95 },
          { label: 'Jul', value: 100 },
          { label: 'Aug', value: 85 },
          { label: 'Sept', value: 60 },
          { label: 'Oct', value: 90 },
          { label: 'Nov', value: 80 },
          { label: 'Dec', value: 110 },
        ],
      },
    ],
  };

  const TopResourceUsageByTenantsMenuChartOptions = () => {
    const { labels, values1, values2, values3 } = extractChartData(apiChart1);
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
          columnWidth: '60%',
          dataLabels: {
            position: 'top',
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent'],
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Usage',
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      fill: {
        opacity: 1,
      },
      colors: ['#64b5f6', '#1e3a8a', '#26c6da'],
    };
    const series = [
      {
        name: 'Call',
        data: values1,
      },
      {
        name: 'DID Number',
        data: values2,
      },
      {
        name: 'SMS',
        data: values3,
      },
    ];
    return { options, series };
  };

  const ResourceUsageTrendChartOptions = () => {
    const { labels, values1, values2, values3 } = extractChartData(apiChart2);
    const options = {
      chart: {
        type: 'line',
        toolbar: {
          show: true,
          tools: {
            download: true,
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
        width: 1.5,
        lineCap: 'round',
      },
      markers: {
        size: 3,
        strokeWidth: 1,
        hover: {
          size: 5,
        },
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Usage',
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      colors: ['#64b5f6', '#1e3a8a', '#26c6da'],
    };
    const series = [
      {
        name: 'Calls',
        data: values1,
      },
      {
        name: 'DID Number',
        data: values2,
      },
      {
        name: 'SMS',
        data: values3,
      },
    ];
    return { options, series };
  };

  const chart1Config = TopResourceUsageByTenantsMenuChartOptions();
  const chart2Config = ResourceUsageTrendChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Top Resource Usage by tenants',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Resource Usage Trend',
      chartType: 'line',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Resource Usage by Tenants"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default ResourceUsageByTenants;
