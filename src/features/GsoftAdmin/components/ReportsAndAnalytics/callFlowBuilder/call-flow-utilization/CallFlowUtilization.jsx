import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function CallFlowUtilization({ setToastAction }) {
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
        name: 'Highest No of call flows usage by tenants',
        data: [
          { label: 'Starstruck Solutions', value: 330 },
          { label: 'Digital Controlz', value: 270 },
          { label: 'BeyondTech', value: 280 },
          { label: 'ZenByte Technologies', value: 250 },
          { label: 'ControLogic Systems', value: 130 },
        ],
      },
    ],
  };

  // const apiChart2 = {
  //   series: [
  //     {
  //       name: 'Common Applet Errors',
  //       data: [
  //         { label: 'Active Call Flows', value: 80 },
  //         { label: 'Inactive Call Flows', value: 20 },
  //       ],
  //     },
  //   ],
  // };

  const HighestNoOfCallFlowsUsageByTenantsChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'bar',
        height: 300,
        toolbar: {
          show: true,
          tools: {
            download: true,
          },
        },
      },
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: '60%',
        },
      },
      colors: ['#E4B680'],
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: labels,
        labels: {
          style: {
            fontSize: '12px',
          },
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        title: {
          text: 'Tenants',
          style: {
            fontSize: '12px',
            fontWeight: 400,
            color: '#333',
          },
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      grid: {
        show: false,
      },
    };
    const series = [
      {
        name: 'No. of Call Flows',
        data: values1,
      },
    ];
    return { options, series };
  };

  // const CommonAppletErrorsChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart2);
  //   const options = {
  //     chart: {
  //       type: 'pie',
  //       height: 300,
  //       toolbar: {
  //         show: true,
  //         tools: {
  //           download: true,
  //           selection: false,
  //           zoom: false,
  //           zoomin: false,
  //           zoomout: false,
  //           pan: false,
  //           reset: false,
  //         },
  //       },
  //     },
  //     labels,
  //     colors: ['#E48383', '#FBC3BC'],
  //     legend: {
  //       position: 'right',
  //       horizontalAlign: 'center',
  //       fontSize: '12px',
  //       fontWeight: 400,
  //     },
  //     dataLabels: {
  //       enabled: true,
  //       formatter: (val) => `${val.toFixed(2)}%`,
  //     },
  //   };
  //   const series = values1;
  //   return { options, series };
  // };

  const chart1Config = HighestNoOfCallFlowsUsageByTenantsChartOptions();
  // const chart2Config = CommonAppletErrorsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Highest No of call flows usage by tenants',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    // 2: {
    //   id: 2,
    //   title: 'Common Applet Errors',
    //   chartType: 'pie',
    //   options: chart2Config?.options,
    //   series: chart2Config?.series,
    //   onlyAllowChart: ['pie'],
    // },
  };

  return (
    <ChartSetup
      title="Call Flow Utilization"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
      vendorTypeTab
    />
  );
}

export default CallFlowUtilization;
