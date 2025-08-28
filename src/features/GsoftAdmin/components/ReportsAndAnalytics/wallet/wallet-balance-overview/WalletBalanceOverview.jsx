import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function WalletBalanceOverview({ setToastAction }) {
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
        name: 'Wallet Share by tenants',
        data: [
          { label: 'Starstruck soln', value: 60000 },
          { label: 'NovaCore Systems', value: 45000 },
          { label: 'FutureDrive', value: 50000 },
          { label: 'BeyondTech', value: 55000 },
          { label: 'Digital Controlz', value: 40000 },
          { label: 'MyNetMedia', value: 48000 },
          { label: 'RealSync', value: 63000 },
          { label: 'MegaSource', value: 52000 },
          { label: 'Cody Fisher', value: 43000 },
          { label: 'Zingtone', value: 57000 },
          { label: 'Supreme', value: 39000 },
          { label: 'Brayden', value: 46000 },
          { label: 'Innovation', value: 41000 },
          { label: 'TechNova', value: 37000 },
          { label: 'BeyondTech', value: 62000 },
          { label: 'RoundEdge', value: 53000 },
          { label: 'FusionTech', value: 47000 },
          { label: 'ZoomTech', value: 34000 },
          { label: 'AlphaWave', value: 29000 },
          { label: 'Cyberlink', value: 32000 },
          { label: 'InfiniData', value: 41000 },
          { label: 'Captialon', value: 43000 },
          { label: 'Neuroflash', value: 58000 },
          { label: 'Innovation', value: 50000 },
          { label: 'Vintaish', value: 47000 },
          { label: 'Synergeex', value: 44000 },
          { label: 'SwiftSync', value: 39000 },
          { label: 'Intellego', value: 54000 },
          { label: 'TechBridge', value: 42000 },
          { label: 'ClaraMarkets', value: 53000 },
          { label: 'AppFetch', value: 48000 },
          { label: 'ByteBank', value: 57000 },
          { label: 'RoboSource', value: 51000 },
        ],
      },
    ],
  };

  const WalletShareByTenantsChartOptions = () => {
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
        labels: {
          rotate: -45,
          style: {
            fontSize: '11px',
          },
        },
      },
      yaxis: {
        title: {
          text: 'Wallet Amount',
          style: { fontSize: '11px', fontWeight: 'bold' },
        },
        labels: {
          formatter: (val) => `${val / 1000}K`,
        },
      },
      colors: ['#5bc0de'],
    };
    const series = [
      {
        name: 'Wallet Share',
        data: values1,
      },
    ];
    return { options, series };
  };

  const chart1Config = WalletShareByTenantsChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Wallet Share by tenants',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
  };

  return (
    <ChartSetup
      title="Wallet Balance Overview"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default WalletBalanceOverview;
