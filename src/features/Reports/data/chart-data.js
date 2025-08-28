export const CallReportsList = [
  {
    id: '1',
    name: 'Calls Summary Report',
    url: 'call-summary-report',
  },
  {
    id: '2',
    name: 'Agent Performance Report',
    url: 'agent-performance-report',
  },
  {
    id: '3',
    name: 'Call Center Health Report',
    url: 'call-center-health-report',
  },
  {
    id: '4',
    name: 'Call Volume Analysis',
    url: 'call-volume-analysis',
  },
  {
    id: '5',
    name: 'Agent Activity Report',
    url: 'agent-activity-report',
  },
  {
    id: '6',
    name: 'Abandonment Call Metrics',
    url: 'abandoned-call-metrics',
  },
  {
    id: '7',
    name: 'Service Level Metrics',
    url: 'service-level-metrics-report',
  },
];

export const EmailReportUsers = [
  { id: 1, name: 'Edvin Doe', email: 'Edvindoe@gmail.com' },
  { id: 2, name: 'Amith', email: 'amith@gmail.com' },
  { id: 3, name: 'Arjun', email: 'arjun@gmail.com' },
  {
    id: 4,
    name: 'Emm Wind',
    eail: 'Emissyewe@gmail.com',
  },
];

export const CallSummaryReportGraphs = [
  {
    id: 1,
    title: 'Incoming Calls by Status',
    options: {
      chart: {
        id: 'stacked-column-chart',
        stacked: true,
      },
      xaxis: {
        categories: ['1', '2', '3', '4', '5', '6', '7'],
      },
      plotOptions: {
        bar: { horizontal: false },
      },
      dataLabels: { enabled: false },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#332FD7', '#B56CAA'],
      yaxis: {
        axisBorder: { show: true },
        axisTicks: { show: true },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
        labels: {
          formatter: (value) => value,
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Answered',
        data: [44, 55, 41, 67, 22, 43, 21, 49, 67, 89, 74, 91],
      },
      {
        name: 'Bounced',
        data: [13, 23, 20, 8, 13, 27, 33, 39, 51, 69, 81, 92],
      },
    ],
    chartType: 'bar',
    type: 'incoming-call-by-status-chart',
    underlyingData: [],
    columns: [],
  },
  {
    id: 2,
    title: 'Outgoing calls by status',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: ['1', '2', '3', '4', '5', '6', '7'],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#0085FF', '#434348'],
      stroke: {
        width: 2,
        curve: 'straight',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: { show: true },
        axisTicks: { show: true },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
        labels: {
          formatter: (value) => `${value} `,
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Outgoing',
        data: [1, 40, 50, 20, 60, 40, 20],
      },
      {
        name: 'Not attended',
        data: [1, 5, 15, 50, 30, 20, 45],
      },
    ],
    chartType: 'line',
    type: 'outgoing-calls-by-status-chart',
    underlyingData: [],
    columns: [],
  },
  // {
  //   id: 3,
  //   title: 'Answered vs missed transfers',
  //   options: {
  //     chart: {
  //       id: 'stacked-column-chart',
  //       stacked: true,
  //     },
  //     xaxis: {
  //       labels: { rotate: -45 },
  //       categories: ['1', '2', '3', '4', '5', '6', '7'],
  //       tickAmount: 12,
  //     },
  //     plotOptions: {
  //       bar: { horizontal: false },
  //     },
  //     dataLabels: { enabled: false },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },
  //     colors: ['#46C09C', '#BE4949'],
  //     yaxis: {
  //       axisBorder: { show: true },
  //       axisTicks: { show: true },
  //       title: {
  //         text: 'Number of Calls',
  //         align: 'center',
  //       },
  //       labels: {
  //         formatter: (value) => `${value}K`,
  //       },
  //     },
  //     grid: {
  //       show: false,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Answered',
  //       data: [44, 55, 41, 67, 22, 43, 21, 49, 67, 89, 74, 91],
  //     },
  //     {
  //       name: 'Bounced',
  //       data: [13, 23, 20, 8, 13, 27, 33, 39, 51, 69, 81, 92],
  //     },
  //   ],
  //   chartType: 'bar',
  //   type: 'answered-vs-missed-transfers-chart',
  //   underlyingData: [],
  //   columns: [],
  // },
  // {
  //   id: 4,
  //   title: 'Incoming calls by queue',
  //   options: {
  //     chart: {
  //       id: 'mixed-chart',
  //       stacked: false,
  //       zoom: {
  //         enabled: false,
  //       },
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },
  //     colors: ['#2596BE', '#06FF10'],
  //     stroke: {
  //       width: 1,
  //       curve: 'smooth',
  //     },
  //     markers: {
  //       size: 3,
  //     },
  //     xaxis: {
  //       categories: ['1', '2', '3', '4', '5', '6', '7'],
  //       tickAmount: 12,
  //     },
  //     yaxis: {
  //       axisBorder: { show: true },
  //       axisTicks: { show: true },
  //       title: {
  //         text: 'Number of Calls',
  //         align: 'center',
  //       },
  //       labels: {
  //         formatter: (value) => `${value}K`,
  //       },
  //     },
  //     grid: {
  //       show: false,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Queue calls',
  //       type: 'column',
  //       data: [30, 40, 150, 50, 49, 40, 20, 91, 70, 130, 45, 100],
  //     },
  //     {
  //       name: 'Avg Response',
  //       type: 'line',
  //       data: [30, 40, 150, 50, 49, 40, 20, 91, 70, 130, 45, 100],
  //     },
  //   ],
  //   chartType: 'line',
  //   type: 'incoming-calls-by-queue-chart',
  //   underlyingData: [],
  //   columns: [],
  // },
  // {
  //   id: 5,
  //   title: 'Average handle time by queue',
  //   options: {
  //     chart: {
  //       id: 'line-chart',
  //       type: 'line',
  //       zoom: {
  //         enabled: false,
  //       },
  //     },
  //     xaxis: {
  //       categories: ['1', '2', '3', '4', '5', '6', '7'],
  //     },
  //     yaxis: {
  //       axisBorder: { show: true },
  //       axisTicks: { show: true },
  //       title: {
  //         text: 'Number of Calls',
  //         align: 'center',
  //       },
  //       labels: {
  //         formatter: (value) => `${value} `,
  //       },
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },
  //     colors: ['#E28743', '#1ABCFE'],
  //     stroke: {
  //       width: 1,
  //       curve: 'smooth',
  //     },
  //     markers: {
  //       size: 3,
  //     },
  //     annotations: {
  //       yaxis: [
  //         {
  //           y: 50,
  //           borderColor: '#A4A4A4',
  //           label: {
  //             borderColor: '#A4A4A4',
  //           },
  //           axisBorder: {
  //             show: true,
  //           },
  //           axisTicks: {
  //             show: true,
  //           },
  //         },
  //       ],
  //       labels: {
  //         show: false,
  //       },
  //       title: {
  //         text: 'Handle (Minutes)',
  //         align: 'center',
  //       },
  //     },
  //     grid: {
  //       show: false,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Median Handle Time',
  //       data: [50, 40, 35, 100, 49, 60, 70],
  //     },
  //     {
  //       name: 'Average Handle Time',
  //       data: [10, 15, 10, 20, 25, 5, 45],
  //     },
  //   ],
  //   chartType: 'line',
  //   type: 'average-handle-time-by-queue-chart',
  //   underlyingData: [],
  //   columns: [],
  // },
  {
    id: 6,
    title: 'Average wait time',
    options: {
      chart: {
        id: 'column-chart',
        stacked: false,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      dataLabels: { enabled: false },
      colors: ['#E0B41D'],
      xaxis: {
        categories: [
          '0.00',
          '1.00',
          '2.00',
          '3.00',
          '4.00',
          '5.00',
          '6.00',
          '7.00',
          '8.00',
          '9.00',
        ],
      },
      annotations: {
        yaxis: [
          {
            // y: 300, // Average value
            borderColor: '#FF0000',
            label: {
              borderColor: '#FF0000',
              style: {
                color: '#fff',
                background: '#FF0000',
              },
              text: 'Average',
            },
          },
        ],
      },
      yaxis: {
        axisBorder: { show: true },
        axisTicks: { show: true },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Wait time',
        data: [300, 400, 450, 350, 500, 480, 180, 380, 320, 300],
      },
    ],
    chartType: 'bar',
    type: 'average-wait-time-chart',
    underlyingData: [],
    columns: [],
  },
];

export const AgentPerformanceReportGraphs = [
  {
    id: 1,
    title: 'Incoming Calls By Agents',
    options: {
      chart: {
        id: 'stacked-column-chart',
        stacked: true,
      },
      xaxis: {
        labels: {
          rotate: -45,
        },
        categories: [
          'Agent 1',
          'Agent 2',
          'Agent 3',
          'Agent 4',
          'Agent 5',
          'Agent 6',
          'Agent 7',
          'Agent 8',
          'Agent 9',
          'Agent 10',
          'Agent 11',
          'Agent 12',
        ],
        grid: {
          show: false,
        },
        tickAmount: 12,
      },
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#1D6DCB', '#4C9EB8'],
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}K`;
          },
        },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
      },
      grid: {
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
    },
    series: [
      {
        name: 'Answered',
        data: [44, 55, 41, 67, 22, 43, 21, 49, 67, 89, 74, 91],
      },
      {
        name: 'Bounced',
        data: [13, 23, 20, 8, 13, 27, 33, 39, 51, 69, 81, 92],
      },
    ],
    chartType: 'bar',
    type: 'incoming-calls-by-agents-chart',
    underlyingData: [],
    columns: [],
  },
  {
    id: 2,
    title: 'Outgoing Calls By Agents',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: ['1', '2', '3', '4', '5', '6', '7'],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#0085FF', '#434348'],
      stroke: {
        width: 2,
        curve: 'straight',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          show: false,
        },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Outgoing',
        data: [1, 40, 50, 20, 60, 40, 20],
      },
      {
        name: 'Not attended',
        data: [1, 5, 15, 50, 30, 20, 45],
      },
    ],
    chartType: 'line',
    type: 'outgoing-calls-by-agents-chart',
    underlyingData: [],
    columns: [],
  },
  {
    id: 3,
    title: 'Missed Calls By Agents',
    options: {
      chart: {
        id: 'column-chart',
        stacked: false,
        zoom: {
          enabled: false,
        },
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#7B26D1'],
      stroke: {
        width: 1,
        curve: 'smooth',
      },
      markers: {
        size: 3,
      },
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
        tickAmount: 12,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}K`;
          },
        },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Missed Calls',
        type: 'column',
        data: [30, 40, 150, 50, 49, 40, 20, 91, 70, 130, 45, 100],
      },
    ],
    chartType: 'line',
    type: 'outgoing-calls-by-agents-chart',
    underlyingData: [],
    columns: [],
  },
  // {
  //   id: 4,
  //   title: 'After Call Work Time By Agents',
  //   options: {
  //     chart: {
  //       id: 'column-chart',
  //       stacked: false,
  //       zoom: {
  //         enabled: false,
  //       },
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },
  //     colors: ['#5A4FDB'],
  //     stroke: {
  //       width: 1,
  //       curve: 'smooth',
  //     },
  //     markers: {
  //       size: 3,
  //     },
  //     xaxis: {
  //       categories: [
  //         'Agent 1',
  //         'Agent 2',
  //         'Agent 3',
  //         'Agent 4',
  //         'Agent 5',
  //         'Agent 6',
  //         'Agent 7',
  //         'Agent 8',
  //         'Agent 9',
  //         'Agent 10',
  //         'Agent 11',
  //         'Agent 12',
  //       ],
  //       tickAmount: 12,
  //     },
  //     yaxis: {
  //       axisBorder: {
  //         show: true,
  //       },
  //       axisTicks: {
  //         show: true,
  //       },
  //       labels: {
  //         formatter(value) {
  //           return `${value}K`;
  //         },
  //       },
  //       title: {
  //         text: 'Number of Calls',
  //         align: 'center',
  //       },
  //     },
  //     grid: {
  //       show: false,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Missed Calls',
  //       type: 'column',
  //       data: [30, 40, 150, 50, 49, 40, 20, 91, 70, 130, 45, 100],
  //     },
  //   ],
  //   chartType: 'line',
  //   type: 'outgoing-calls-by-agents-chart',
  //   underlyingData: [],
  //   columns: [],
  // },
  // {
  //   id: 5,
  //   title: 'Speed Of Answer By Agents',
  //   options: {
  //     chart: {
  //       type: 'bar',
  //       zoom: {
  //         enabled: false,
  //       },
  //     },
  //     plotOptions: {
  //       bar: {
  //         horizontal: false,
  //       },
  //     },
  //     dataLabels: {
  //       enabled: false,
  //     },
  //     xaxis: {
  //       categories: [
  //         'Jan',
  //         'Feb',
  //         'Mar',
  //         'Apr',
  //         'May',
  //         'Jun',
  //         'Jul',
  //         'Aug',
  //         'Sep',
  //         'Oct',
  //         'Nov',
  //         'Dec',
  //       ],
  //       tickAmount: 12,
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },

  //     colors: ['#6DA216', '#EFCD56'],
  //     yaxis: {
  //       axisBorder: {
  //         show: true,
  //       },
  //       axisTicks: {
  //         show: true,
  //       },
  //       title: {
  //         text: 'Handle (Minutes)',
  //         align: 'center',
  //       },
  //     },

  //     grid: {
  //       show: false,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Answer Time',
  //       data: [90, 40, 45, 50, 49, 60, 40, 80, 75, 20, 99, 40],
  //     },
  //     {
  //       name: 'Avg. Speed',
  //       data: [75, 30, 25, 40, 60, 30, 40, 45, 50, 49, 60, 40],
  //     },
  //   ],
  //   chartType: 'bar',
  //   type: 'outgoing-calls-by-agents-chart',
  //   underlyingData: [],
  //   columns: [],
  // },
];

export const CallCenterHealthReportGraphs = [
  {
    id: 1,
    title: 'Incoming Calls',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#EC897C'],
      stroke: {
        width: 2,
        curve: 'straight',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}K`;
          },
        },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
      },

      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Not Attended',
        data: [1, 80, 60, 80, 60, 40, 20, 200, 150, 200, 90, 300],
      },
    ],
    chartType: 'line',
    type: 'incoming-calls-chart',
    underlyingData: [],
    columns: [],
  },
  {
    id: 2,
    title: 'Total Abandoned Calls',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: [
          '0.00',
          '1.00',
          '2.00',
          '3.00',
          '4.00',
          '5.00',
          '6.00',
          '7.00',
          '8.00',
          '9.00',
        ],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#435F75'],
      stroke: {
        width: 1,
        curve: 'smooth',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}%`;
          },
        },
        title: {
          text: '% Of Calls Abandoned',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Call Abandoned',
        data: [250, 180, 160, 100, 60, 40, 20, 100, 150, 125],
      },
    ],
    chartType: 'line',
    type: 'total-abandoned-calls',
    underlyingData: [],
    columns: [],
  },
  // {
  //   id: 3,
  //   title: 'Total Voice Mails',
  //   options: {
  //     chart: {
  //       type: 'pie',
  //     },
  //     labels: ['voice mails', 'Total mails'],
  //     colors: ['#54B5E9', '#1888CB'],
  //     legend: {
  //       show: true,
  //       position: 'right',
  //       showForSingleSeries: true,
  //     },
  //     stroke: {
  //       show: false,
  //       width: 0,
  //       colors: undefined,
  //     },
  //     animation: {
  //       enabled: true,
  //       easing: 'easeinout',
  //       speed: 800,
  //       animateGradually: {
  //         enabled: true,
  //         delay: 150,
  //       },
  //       dynamicAnimation: {
  //         enabled: true,
  //         speed: 350,
  //       },
  //     },
  //     dataLabels: {
  //       enabled: true,
  //     },
  //     responsive: [
  //       {
  //         breakpoint: 1024,
  //         options: {
  //           chart: {
  //             width: '100%',
  //           },
  //           legend: {
  //             position: 'bottom',
  //           },
  //         },
  //       },
  //       {
  //         breakpoint: 768,
  //         options: {
  //           chart: {
  //             width: '100%',
  //           },
  //           legend: {
  //             position: 'bottom',
  //           },
  //         },
  //       },
  //       {
  //         breakpoint: 480,
  //         options: {
  //           chart: {
  //             width: '100%',
  //           },
  //           legend: {
  //             position: 'bottom',
  //           },
  //         },
  //       },
  //     ],
  //   },
  //   series: [22, 78],
  //   chartType: 'pie',
  //   type: 'total-voice-mails',
  //   underlyingData: [],
  //   columns: [],
  // },
  // {
  //   id: 4,
  //   title: 'Total Transfer',
  //   options: {
  //     chart: {
  //       id: 'column-chart',
  //       stacked: false,
  //       zoom: {
  //         enabled: false,
  //       },
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },
  //     colors: ['#6174A4'],
  //     stroke: {
  //       width: 1,
  //       curve: 'smooth',
  //     },
  //     markers: {
  //       size: 3,
  //     },
  //     xaxis: {
  //       categories: [
  //         'Jan',
  //         'Feb',
  //         'Mar',
  //         'Apr',
  //         'May',
  //         'Jun',
  //         'Jul',
  //         'Aug',
  //         'Sep',
  //         'Oct',
  //         'Nov',
  //         'Dec',
  //       ],
  //       tickAmount: 12,
  //     },
  //     yaxis: {
  //       axisBorder: {
  //         show: true,
  //       },
  //       axisTicks: {
  //         show: true,
  //       },
  //       labels: {
  //         formatter(value) {
  //           return `${value}K`;
  //         },
  //       },
  //       title: {
  //         text: 'Number of Calls',
  //         align: 'center',
  //       },
  //     },
  //     grid: {
  //       show: false,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Missed Calls',
  //       type: 'column',
  //       data: [30, 40, 150, 50, 49, 40, 20, 91, 70, 130, 45, 100],
  //     },
  //   ],
  //   chartType: 'bar',
  //   type: 'total-transfer',
  //   underlyingData: [],
  //   columns: [],
  // },
  {
    id: 5,
    title: 'Total Outgoing Calls',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: ['1', '2', '3', '4', '5', '6', '7'],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#30577D', '#88AB4D'],
      stroke: {
        width: 2,
        curve: 'straight',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          show: false,
        },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Outgoing',
        data: [1, 40, 50, 20, 60, 40, 20],
      },
      {
        name: 'Not attended',
        data: [1, 5, 15, 50, 30, 20, 45],
      },
    ],
    chartType: 'line',
    type: 'total-outgoing-calls',
    underlyingData: [],
    columns: [],
  },
  {
    id: 6,
    title: 'Total Missed Calls',
    options: {
      chart: {
        id: 'column-chart',
        stacked: false,
        zoom: {
          enabled: false,
        },
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#7B26D1'],
      stroke: {
        width: 1,
        curve: 'smooth',
      },
      markers: {
        size: 3,
      },
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
        tickAmount: 12,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}K`;
          },
        },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Missed Calls',
        type: 'column',
        data: [30, 40, 150, 50, 49, 40, 20, 91, 70, 130, 45, 100],
      },
    ],
    chartType: 'line',
    type: 'total-missed-calls',
    underlyingData: [],
    columns: [],
  },
  // {
  //   id: 7,
  //   title: 'Missed Transfers',
  //   options: {
  //     chart: {
  //       type: 'donut',
  //     },
  //     labels: ['Total Calls', 'Missed Calls'],
  //     colors: ['#E4BE4C', '#147777'],
  //     legend: {
  //       show: true,
  //       position: 'right',
  //       showForSingleSeries: true,
  //     },
  //     stroke: {
  //       show: false,
  //       width: 0,
  //       colors: undefined,
  //     },
  //     animation: {
  //       enabled: true,
  //       easing: 'easeinout',
  //       speed: 800,
  //       animateGradually: {
  //         enabled: true,
  //         delay: 150,
  //       },
  //       dynamicAnimation: {
  //         enabled: true,
  //         speed: 350,
  //       },
  //     },
  //     dataLabels: {
  //       enabled: true,
  //     },
  //   },
  //   series: [22, 78],
  //   chartType: 'donut',
  //   type: 'missed-transfers',
  //   underlyingData: [],
  //   columns: [],
  // },
  // {
  //   id: 8,
  //   title: 'Average Wait Time Of Calls',
  //   options: {
  //     chart: {
  //       type: 'bar',
  //       zoom: {
  //         enabled: false,
  //       },
  //     },
  //     plotOptions: {
  //       bar: {
  //         horizontal: false,
  //       },
  //     },
  //     dataLabels: {
  //       enabled: false,
  //     },
  //     xaxis: {
  //       categories: [
  //         'Jan',
  //         'Feb',
  //         'Mar',
  //         'Apr',
  //         'May',
  //         'Jun',
  //         'Jul',
  //         'Aug',
  //         'Sep',
  //         'Oct',
  //         'Nov',
  //         'Dec',
  //       ],
  //       tickAmount: 12,
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },

  //     colors: ['#5DB21A', '#6523B9'],
  //     yaxis: {
  //       axisBorder: {
  //         show: true,
  //       },
  //       axisTicks: {
  //         show: true,
  //       },
  //       title: {
  //         text: 'Calls (Minutes)',
  //         align: 'center',
  //       },
  //     },

  //     grid: {
  //       show: false,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Average wait time',
  //       data: [90, 40, 45, 50, 49, 60, 40, 80, 75, 20, 99, 40],
  //     },
  //     {
  //       name: 'Individual Calls Times',
  //       data: [75, 30, 25, 40, 60, 30, 40, 45, 50, 49, 60, 40],
  //     },
  //   ],
  //   chartType: 'bar',
  //   type: 'average-wait-time-of-calls',
  //   underlyingData: [],
  //   columns: [],
  // },
];

export const CallVolumeAnalysisReportGraphs = [
  {
    id: 1,
    title: 'Call volume trend by month',
    options: {
      chart: {
        id: 'stacked-column-chart',
        stacked: true,
      },
      xaxis: {
        labels: {
          rotate: -45,
        },
        categories: ['Sep,2023'],
        grid: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#1DAFB8', '#1B5AB9'],
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },

        title: {
          text: 'Total Calls',
          align: 'center',
        },
      },
      grid: {
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
    },
    series: [
      {
        name: 'Ongoing',
        data: [440],
      },
      {
        name: 'Incoming',
        data: [130],
      },
    ],
    chartType: 'bar',
    type: 'call-volume-trend-by-month',
    cardType: 2,
    underlyingData: [],
    columns: [],
  },
  {
    id: 2,
    title: 'Call Volume Trend By Day Of The Month',
    options: {
      chart: {
        id: 'stacked-column-chart',
        stacked: true,
      },
      xaxis: {
        labels: {
          rotate: -45,
        },
        categories: ['10', '20', '30', '40', '50', '60', '70', '80', '90', '100'],
        grid: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#1DAFB8', '#1B5AB9'],
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        title: {
          text: 'Total Calls',
          align: 'center',
        },
      },
      grid: {
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
    },
    series: [
      {
        name: 'Ongoing',
        data: [44, 55, 41, 67, 22, 43, 67, 89, 74, 91],
      },
      {
        name: 'Incoming',
        data: [13, 23, 20, 8, 13, 27, 51, 69, 81, 92],
      },
    ],
    chartType: 'bar',
    type: 'call-volume-trend-by-day-of-the-month',
    cardType: 2,
    underlyingData: [],
    columns: [],
  },
  {
    id: 3,
    title: 'Call Volume Trend By Day Of The Week',
    options: {
      chart: {
        id: 'stacked-column-chart',
        stacked: true,
      },
      xaxis: {
        labels: {
          rotate: -45,
        },
        categories: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        grid: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#1DAFB8', '#1B5AB9'],
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        title: {
          text: 'Total Calls',
          align: 'center',
        },
      },
      grid: {
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
    },
    series: [
      {
        name: 'Ongoing',
        data: [44, 55, 100, 67, 22, 43, 67],
      },
      {
        name: 'Incoming',
        data: [200, 23, 200, 8, 13, 27, 92],
      },
    ],
    chartType: 'bar',
    type: 'call-volume-trend-by-day-of-the-week',
    cardType: 2,
    underlyingData: [],
    columns: [],
  },
  {
    id: 4,
    title: 'Call Volume Trend By Day Of The Day',
    options: {
      chart: {
        id: 'stacked-column-chart',
        stacked: true,
      },
      xaxis: {
        labels: {
          rotate: -45,
        },
        categories: ['10', '20', '30', '40', '50', '60', '70', '80', '90', '100'],
        grid: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#1DAFB8', '#1B5AB9'],
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        title: {
          text: 'Total Calls',
          align: 'center',
        },
      },
      grid: {
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
    },
    series: [
      {
        name: 'Ongoing',
        data: [44, 55, 41, 67, 22, 43, 67, 89, 74, 91],
      },
      {
        name: 'Incoming',
        data: [13, 23, 20, 8, 13, 27, 51, 69, 81, 92],
      },
    ],
    chartType: 'bar',
    type: 'call-volume-trend-by-day-of-the-day',
    cardType: 2,
    underlyingData: [],
    columns: [],
  },
];

export const AbandonmentCallMetricsGraphs = [
  {
    id: 1,
    title: 'Abandoned Calls',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: [
          '0.00',
          '1.00',
          '2.00',
          '3.00',
          '4.00',
          '5.00',
          '6.00',
          '7.00',
          '8.00',
          '9.00',
        ],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#C048F9'],
      stroke: {
        width: 1,
        curve: 'smooth',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}%`;
          },
        },
        title: {
          text: '% Of Calls Abandoned',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Call Abandoned',
        data: [250, 180, 160, 100, 60, 40, 20, 100, 150, 125],
      },
    ],
    chartType: 'line',
    type: 'abandoned-calls',
    underlyingData: [],
    columns: [],
  },
  {
    id: 2,
    title: 'Avg wait time (Abandoned Calls)',
    options: {
      chart: {
        id: 'column-chart',
        stacked: false,
      },
      legend: {
        show: true,
        position: 'top',
        showForSingleSeries: true,
      },
      dataLabels: {
        enabled: false,
      },
      colors: ['#7F59EB'],
      xaxis: {
        categories: [
          '0.00',
          '1.00',
          '2.00',
          '3.00',
          '4.00',
          '5.00',
          '6.00',
          '7.00',
          '8.00',
          '9.00',
        ],
      },
      annotations: {
        yaxis: [
          {
            y: 300,
            borderColor: '#A4A4A4',
            label: {
              borderColor: '#A4A4A4',
              style: {
                color: '#fff',
                background: '#A4A4A4',
              },
              text: 'Average',
            },
          },
        ],
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}%`;
          },
        },
        title: {
          text: '% Of Calls Abandoned',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Wait time',
        data: [300, 400, 450, 350, 500, 480, 180, 380, 320, 300],
      },
    ],
    chartType: 'bar',
    type: 'avg-wait-time-abandoned-calls',
    underlyingData: [],
    columns: [],
  },
  // {
  //   id: 3,
  //   title: 'Short Abandoned',
  //   options: {
  //     chart: {
  //       type: 'bar',
  //       height: 350,
  //       stacked: true,
  //     },
  //     grid: {
  //       xaxis: {
  //         lines: {
  //           show: false,
  //         },
  //       },
  //       yaxis: {
  //         lines: {
  //           show: false,
  //         },
  //       },
  //     },
  //     stroke: {
  //       width: 1,
  //       colors: ['#fff'],
  //     },
  //     dataLabels: {
  //       enabled: false,
  //       formatter: (val) => `${val / 1000}K`,
  //     },

  //     plotOptions: {
  //       bar: {
  //         horizontal: false,
  //       },
  //     },
  //     xaxis: {
  //       categories: ['05/23', '05/30', '06/07', '06/14', '06/21', '06/30'],
  //     },
  //     fill: {
  //       opacity: 1,
  //     },
  //     colors: ['#D4A839', '#D4A839', '#D76614', '#D76614'],
  //     yaxis: {
  //       axisBorder: {
  //         show: true,
  //       },
  //       axisTicks: {
  //         show: true,
  //       },
  //       labels: {
  //         formatter: (val) => `${val / 1000}K`,
  //       },
  //     },
  //     legend: {
  //       position: 'top',
  //       horizontalAlign: 'left',
  //       showForSingleSeries: true,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Outgoing 1',
  //       group: 'budget',
  //       data: [44000, 55000, 41000, 67000, 22000, 43000],
  //     },
  //     {
  //       name: 'Outgoing 2',
  //       group: 'actual',
  //       data: [48000, 50000, 40000, 65000, 25000, 40000],
  //     },
  //     {
  //       name: 'Incoming 1 ',
  //       group: 'budget',
  //       data: [13000, 36000, 20000, 8000, 13000, 27000],
  //     },
  //     {
  //       name: 'Incoming 2',
  //       group: 'actual',
  //       data: [20000, 40000, 25000, 10000, 12000, 28000],
  //     },
  //   ],
  //   chartType: 'bar',
  //   type: 'short-abandoned',
  //   underlyingData: [],
  //   columns: [],
  // },
  // {
  //   id: 4,
  //   title: 'Abandoned Calls by Queue',
  //   options: {
  //     chart: {
  //       id: 'line-chart',
  //       type: 'line',
  //       zoom: {
  //         enabled: false,
  //       },
  //     },
  //     xaxis: {
  //       categories: [
  //         'Queue 1',
  //         'Queue 2',
  //         'Queue 3',
  //         'Queue 4',
  //         'Queue 5',
  //         'Queue 6',
  //         'Queue 7',
  //         'Queue 8',
  //         'Queue 9',
  //         'Queue 10',
  //       ],
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },
  //     colors: ['#4711E0'],
  //     stroke: {
  //       width: 1,
  //       curve: 'smooth',
  //     },
  //     markers: {
  //       size: 3,
  //     },
  //     yaxis: {
  //       axisBorder: {
  //         show: true,
  //       },
  //       axisTicks: {
  //         show: true,
  //       },
  //       title: {
  //         text: 'Number of Calls',
  //         align: 'center',
  //       },
  //     },
  //     grid: {
  //       show: false,
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Call Abandoned',
  //       data: [250, 180, 160, 100, 150, 180, 150, 100, 150, 125],
  //     },
  //   ],
  //   chartType: 'line',
  //   type: 'abandoned-calls-by-queue',
  //   underlyingData: [],
  //   columns: [],
  // },
  {
    id: 5,
    title: 'Incoming Calls',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#2B84E2'],
      stroke: {
        width: 1,
        curve: 'straight',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        title: {
          text: 'Number Of Calls',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Incoming Calls',
        data: [0, 40, 30, 80, 60, 40, 0],
      },
    ],
    chartType: 'line',
    type: 'abandoned-calls-by-queue',
    underlyingData: [],
    columns: [],
  },
  {
    id: 6,
    title: 'Abandoned Call By Reason',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#B33DC6'],
      stroke: {
        width: 1,
        curve: 'straight',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        title: {
          text: 'Number Of Calls',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Abandon',
        data: [20, 40, 30, 20, 40, 20, 80],
      },
    ],
    chartType: 'line',
    type: 'abandoned-calls-by-queue',
    underlyingData: [],
    columns: [],
  },
];

export const ServiceLevelMetricsReportGraphs = [
  {
    id: 1,
    title: 'Avg wait time',
    options: {
      chart: {
        type: 'bar',
        zoom: {
          enabled: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: ['05/23', '05/24', '05/25', '05/26', '05/27', '05/28', '05/29'],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },

      colors: ['#3ABFA7', '#C8A013'],
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        title: {
          text: 'Wait Time',
          align: 'center',
        },
      },

      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Incoming',
        data: [90, 40, 45, 50, 49, 60, 40],
      },
      {
        name: 'Outgoing',
        data: [75, 30, 25, 40, 60, 30, 40],
      },
    ],
    chartType: 'bar',
    type: 'avg-wait-time',
    underlyingData: [],
    columns: [],
  },
  {
    id: 2,
    title: 'Avg time to answer',
    options: {
      chart: {
        id: 'column-chart',
        stacked: false,
      },
      legend: {
        show: true,
        position: 'top',
        showForSingleSeries: true,
      },
      dataLabels: {
        enabled: false,
      },

      colors: ['#326C69'],
      xaxis: {
        categories: [
          '0.00',
          '1.00',
          '2.00',
          '3.00',
          '4.00',
          '5.00',
          '6.00',
          '7.00',
          '8.00',
          '9.00',
        ],
      },
      annotations: {
        yaxis: [
          {
            y: 300,
            borderColor: '#A4A4A4',
            label: {
              borderColor: '#A4A4A4',
              style: {
                color: '#fff',
                background: '#A4A4A4',
              },
              text: 'Average',
            },
          },
        ],
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}%`;
          },
        },
        title: {
          text: '% Of Calls time to answer',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Call Answer',
        data: [300, 400, 450, 350, 500, 480, 180, 380, 320, 300],
      },
    ],
    chartType: 'bar',
    type: 'avg-time-to-answer',
    underlyingData: [],
    columns: [],
  },
  {
    id: 3,
    title: 'Service Level by Date',
    options: {
      chart: {
        id: 'stacked-column-chart',
        stacked: true,
      },
      xaxis: {
        labels: {
          rotate: -45,
        },
        categories: [
          'May 21',
          'May 22',
          'May 23',
          'May 24',
          'May 25',
          'May 26',
          'May 27',
          'May 28',
          'May 29',
          'May 30',
          'May 31',
        ],
        grid: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#326C69', '#B6D53A'],
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}K`;
          },
        },
        title: {
          text: 'Number of Calls',
          align: 'center',
        },
      },
      grid: {
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
    },
    series: [
      {
        name: 'Answered Calls',
        data: [44, 55, 41, 67, 22, 43, 21, 80, 60, 120, 60],
      },
      {
        name: 'Abandoned Calls',
        data: [13, 23, 20, 8, 13, 27, 33, 80, 70, 90, 100],
      },
    ],
    chartType: 'bar',
    type: 'service-level-by-date',
    underlyingData: [],
    columns: [],
  },
  {
    id: 4,
    title: 'Longest wait time',
    options: {
      chart: {
        type: 'bar',
        zoom: {
          enabled: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: ['05/23', '05/24', '05/25', '05/26', '05/27', '05/28', '05/29'],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#8D5151', '#55AEB4'],
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        title: {
          text: 'Wait Time',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Incoming',
        data: [150, 47, 45, 50, 60, 60, 100],
      },
      {
        name: 'Outgoing',
        data: [75, 15, 80, 40, 60, 10, 50],
      },
    ],
    chartType: 'bar',
    type: 'longest-wait-time',
    underlyingData: [],
    columns: [],
  },
  {
    id: 5,
    title: 'Abandoned Calls',
    options: {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#208A1A'],
      stroke: {
        width: 1,
        curve: 'smooth',
      },
      markers: {
        size: 3,
      },
      annotations: {
        yaxis: [
          {
            y: 50,
            borderColor: '#A4A4A4',
            label: {
              borderColor: '#A4A4A4',
            },
          },
        ],
        labels: {
          show: false,
        },
        title: {
          text: 'Wait Time',
          align: 'center',
        },
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
      },
      grid: {
        show: false,
      },
    },
    series: [
      {
        name: 'Abandoned Call',
        data: [50, 40, 35, 100, 250, 140, 70, 40, 90, 50, 76, 150],
      },
    ],
    chartType: 'line',
    type: 'abandoned-calls',
    underlyingData: [],
    columns: [],
  },
  // {
  //   id: 6,
  //   title: 'Service Level by Queue',
  //   options: {
  //     chart: {
  //       id: 'stacked-column-chart',
  //       stacked: true,
  //     },
  //     xaxis: {
  //       labels: {
  //         rotate: -45,
  //       },
  //       categories: [
  //         'Que 1',
  //         'Que 2',
  //         'Que 3',
  //         'Que 4',
  //         'Que 5',
  //         'Que 6',
  //         'Que 7',
  //         'Que 8',
  //         'Que 9',
  //         'Que 10',
  //       ],
  //       grid: {
  //         show: false,
  //       },
  //     },
  //     plotOptions: {
  //       bar: {
  //         horizontal: false,
  //       },
  //     },
  //     dataLabels: {
  //       enabled: false,
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },
  //     colors: ['#96A500', '#617361'],
  //     yaxis: {
  //       axisBorder: {
  //         show: true,
  //       },
  //       axisTicks: {
  //         show: true,
  //       },
  //       labels: {
  //         formatter(value) {
  //           return `${value}K`;
  //         },
  //       },
  //       title: {
  //         text: 'Number of Calls',
  //         align: 'center',
  //       },
  //     },
  //     grid: {
  //       xaxis: {
  //         lines: {
  //           show: false,
  //         },
  //       },
  //       yaxis: {
  //         lines: {
  //           show: false,
  //         },
  //       },
  //     },
  //   },
  //   series: [
  //     {
  //       name: 'Answered Calls',
  //       data: [44, 55, 41, 67, 22, 43, 80, 60, 120, 60],
  //     },
  //     {
  //       name: 'Abandoned Calls',
  //       data: [13, 23, 20, 13, 27, 33, 80, 70, 90, 100],
  //     },
  //   ],
  //   chartType: 'bar',
  //   type: 'service-level-by-queue',
  //   underlyingData: [],
  //   columns: [],
  // },
];
