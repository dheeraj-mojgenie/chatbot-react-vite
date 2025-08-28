import React from 'react';
import useStore from '../../../store';

function ReportTopHeaderStrip({ title }) {
  const { isPrint } = useStore();
  if (!isPrint) {
    return (
      <div
        className={`d-flex align-items-center gap-3 py-3 px-4 bg-white mb-3 justify-content-between flex-wrap ${
          isPrint ? 'd-none' : ''
        }`}
        style={{
          marginLeft: '-16px',
          marginRight: '-16px',
          boxShadow: '0px 1px 4px 0px #0000001F',
          borderTop: '1px solid #E1E3EE',
        }}
      >
        <div className="d-flex align-items-center gap-1">
          <h4 className="m-0 fw-500 fs-13px text-primary">{title}</h4>
        </div>
      </div>
    );
  }
}

export default ReportTopHeaderStrip;
