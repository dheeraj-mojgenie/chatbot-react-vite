// ApexCharts configuration to fix non-passive event listener warnings
// This configuration ensures that touch events use passive listeners for better performance

const apexChartsGlobalConfig = {
  chart: {
    // Disable animations to reduce event listener overhead
    animations: {
      enabled: false,
    },
    // Disable toolbar interactions that might cause event listener issues
    toolbar: {
      show: false,
    },
    // Disable zoom and pan interactions that use touch events
    zoom: {
      enabled: false,
    },
    selection: {
      enabled: false,
    }
  },
  // Disable interactions that might cause scroll-blocking events
  plotOptions: {
    pie: {
      expandOnClick: false,
    },
    donut: {
      expandOnClick: false,
    }
  },
  // Disable hover states that might cause performance issues
  states: {
    hover: {
      filter: {
        type: 'none',
      },
    },
    active: {
      filter: {
        type: 'none',
      },
    }
  },
  // Configure responsive behavior without touch events
  responsive: [{
    breakpoint: 768,
    options: {
      chart: {
        toolbar: {
          show: false,
        }
      }
    }
  }]
};

// Function to merge global config with component-specific config
export const mergeApexChartsConfig = (componentConfig = {}) => {
  const mergeDeep = (target, source) => {
    const result = { ...target };

    Object.keys(source).forEach((key) => {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = mergeDeep(result[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    });

    return result;
  };

  return mergeDeep(apexChartsGlobalConfig, componentConfig);
};

// Initialize global ApexCharts configuration
export const initializeApexChartsConfig = () => {
  // Add global CSS to prevent scroll issues
  if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = `
      .apexcharts-canvas {
        touch-action: pan-y pinch-zoom !important;
      }
      .apexcharts-tooltip {
        pointer-events: none !important;
      }
    `;
    document.head.appendChild(style);
  }
};

export default apexChartsGlobalConfig;
