import React from 'react';

function PatternSelector({ patterns, selectedPattern, onSelect, title }) {
  const BORDER_STYLES = {
    active: '1px solid #2D50C8',
    default: '1px solid #ddd',
  };

  const getBorderStyle = (index) => BORDER_STYLES[index === selectedPattern ? 'active' : 'default'];
  return (
    <>
      <h4 className="fs-13px fw-500 my-3">{title}</h4>
      <div className="row">
        {patterns.map((pattern) => (
          <div
            key={pattern.id}
            className="col-sm-4 col-6 mb-3"
            onClick={() => onSelect(pattern.id)}
            style={{ cursor: 'pointer' }}
          >
            <div
              className={`${title
                .toLowerCase()
                .replace(' ', '_')}_style rounded overflow-hidden d-inline-block ${
                pattern.isText ? 'text-center' : ''
              }`}
              style={{
                border: getBorderStyle(pattern.id),
                ...(pattern.isText ? { height: '24px', width: '105px' } : {}),
              }}
            >
              {pattern.isText ? (
                pattern.name
              ) : (
                <img
                  src={pattern.imgSrc}
                  alt={pattern.name}
                  style={pattern.transform ? { transform: pattern.transform } : {}}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default PatternSelector;
