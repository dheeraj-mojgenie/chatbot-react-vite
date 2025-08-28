/* eslint-disable react/jsx-curly-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useState, useEffect } from 'react';
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps';
import { scaleLinear } from 'd3-scale';

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const sizeScale = scaleLinear().domain([0, 1000]).range([5, 15]);

const zoomButtonStyle = {
  color: '#374151',
  backgroundColor: '#f9fafb',
  border: '1px solid #d1d5db',
  cursor: 'pointer',
  fontSize: 18,
  width: 35,
  height: 35,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.2s',
};

function WorldMapCard({ data = [] }) {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [dimensions, setDimensions] = useState({ width: 900, height: 450 });
  const [isCompact, setIsCompact] = useState(false);
  const containerRef = React.useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const containerWidth =
          containerRef.current.offsetWidth || Math.min(window.innerWidth * 0.95, 1200);
        const containerHeight = Math.max(
          Math.min(containerWidth * 0.5, window.innerHeight * 0.7),
          250
        );
        const compact = containerWidth < 600;
        setDimensions({ width: containerWidth, height: containerHeight });
        setIsCompact(compact);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    if (containerRef.current && window.ResizeObserver) {
      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(containerRef.current);
      return () => {
        resizeObserver.disconnect();
        window.removeEventListener('resize', handleResize);
      };
    }

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const legendContainerStyle = {
    width: isCompact ? '100%' : Math.min(220, dimensions.width * 0.25),
    minWidth: isCompact ? 'auto' : 180,
    maxWidth: isCompact ? '100%' : 250,
    padding: isCompact ? '12px' : '16px',
    background: '#fff',
    borderRadius: 8,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    flexDirection: isCompact ? 'row' : 'column',
    flexWrap: 'wrap',
    alignItems: isCompact ? 'flex-start' : 'flex-start',
    gap: isCompact ? '8px' : '0',
    marginTop: isCompact ? '12px' : '0',
    marginLeft: isCompact ? '0' : '12px',
    justifyContent: isCompact ? 'flex-start' : 'flex-start',
  };

  const legendCircleStyle = {
    width: 12,
    height: 12,
    borderRadius: '50%',
    display: 'inline-block',
    marginRight: 8,
    flexShrink: 0,
  };

  const containerStyle = {
    position: 'relative',
    width: '100%',
    height: '100%',
    minHeight: '260px',
    maxHeight: '300px',
    margin: 'auto',
    display: 'flex',
    flexDirection: isCompact ? 'column' : 'row',
    background: '#f8fafc',
    // boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
  };

  const mapContainerStyle = {
    flex: 1,
    position: 'relative',
    minHeight: isCompact ? '150px' : '250px',
    height: isCompact ? 'auto' : '100%',
    background: '#e2e8f0',
  };

  const zoomControlsStyle = {
    position: 'absolute',
    top: 15,
    right: 15,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    zIndex: 10,
  };

  return (
    <div ref={containerRef} style={containerStyle}>
      <div style={mapContainerStyle}>
        <div style={zoomControlsStyle}>
          <button
            type="button"
            onClick={() => setZoom(Math.min(zoom * 1.2, 8))}
            style={{
              ...zoomButtonStyle,
              ':hover': { backgroundColor: '#e5e7eb' },
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#e5e7eb';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#f9fafb';
            }}
          >
            +
          </button>
          <button
            type="button"
            onClick={() => setZoom(Math.max(zoom / 1.2, 0.5))}
            style={{
              ...zoomButtonStyle,
              ':hover': { backgroundColor: '#e5e7eb' },
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#e5e7eb';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#f9fafb';
            }}
          >
            −
          </button>
        </div>

        <ComposableMap
          projection="geoMercator"
          width={dimensions.width * (isCompact ? 1 : 0.75)}
          height={isCompact ? 200 : dimensions.height}
          style={{ width: '100%', height: '100%' }}
        >
          <ZoomableGroup zoom={zoom} center={[0, 20]}>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies?.map((geo) => {
                  const isSelected = selectedCountry === geo.properties.NAME;
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={isSelected ? '#60A5FA' : '#CBD5E1'}
                      stroke="#FFFFFF"
                      strokeWidth={0.5}
                      onClick={() => setSelectedCountry(geo.properties.NAME)}
                      style={{
                        default: { outline: 'none' },
                        hover: { fill: '#3B82F6', cursor: 'pointer' },
                        pressed: { fill: '#1E3A8A' },
                      }}
                    />
                  );
                })
              }
            </Geographies>

            {data?.map(({ name, coordinates, value, color }) => (
              <Marker key={name} coordinates={coordinates}>
                <circle
                  r={sizeScale(value)}
                  fill={color}
                  stroke="white"
                  strokeWidth={1.5}
                  style={{ cursor: 'pointer' }}
                />
              </Marker>
            ))}
          </ZoomableGroup>
        </ComposableMap>

        {selectedCountry && (
          <div
            style={{
              position: 'absolute',
              top: 15,
              left: 15,
              background: 'rgba(255, 255, 255, 0.95)',
              padding: '8px 12px',
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
              color: '#374151',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              zIndex: 10,
            }}
          >
            {selectedCountry}
          </div>
        )}
      </div>

      {data?.length > 0 && (
        <div style={legendContainerStyle}>
          {data?.map(({ name, value, color }) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: isCompact ? 0 : 8,
                fontSize: 12,
                color: '#4b5563',
                minWidth: isCompact ? 'auto' : '100%',
                flexShrink: 0,
                padding: isCompact ? '4px 6px' : '0',
                borderRadius: isCompact ? 4 : 0,
                backgroundColor: isCompact ? '#f9fafb' : 'transparent',
              }}
            >
              <span style={{ ...legendCircleStyle, backgroundColor: color }} />
              <span
                style={{
                  whiteSpace: isCompact ? 'nowrap' : 'normal',
                  fontSize: isCompact ? 11 : 12,
                  lineHeight: 1.2,
                }}
              >
                {name} - {value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default WorldMapCard;
