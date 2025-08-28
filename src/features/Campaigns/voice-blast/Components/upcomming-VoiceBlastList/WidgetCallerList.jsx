import React from 'react';

function WidgetCallerList({ show }) {
  return (
    <div className={`bg-white shadow-3 scroll-custom widget-callerList ${show ? 'active' : ''}`}>
      <div className="p-3 rounded bg-seaShell d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widgetList-placeholder.svg" alt="" />
          </div>
          <div>
            <p className="fs-13px m-0">Rita Book</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span
            className="fs-9px color-green fw-500 rounded px-2 py-1"
            style={{ background: '#9FD2C0' }}
          >
            Completed
          </span>
        </div>
      </div>
      <div className="p-3 rounded bg-seaShell d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widgetList-placeholder.svg" alt="" />
          </div>
          <div>
            <p className="fs-13px m-0">Lee A. Sun</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span
            className="fs-9px fw-500 rounded px-2 py-1"
            style={{ background: '#F9D6D6', color: '#E41C1C' }}
          >
            Failed
          </span>
        </div>
      </div>
      <div className="p-3 rounded bg-seaShell d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widgetList-placeholder.svg" alt="" />
          </div>
          <div>
            <p className="fs-13px m-0">Ray Sin</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span
            className="fs-9px color-green fw-500 rounded px-2 py-1"
            style={{ background: '#9FD2C0' }}
          >
            Completed
          </span>
        </div>
      </div>
      <div className="p-3 rounded bg-pattens-blue d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widget-dp.svg" alt="" style={{ maxWidth: '30px' }} />
          </div>
          <div>
            <p className="fs-13px m-0">Ivana Withew</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span className="fs-12px fw-500 rounded px-2 py-1" style={{ color: '#1543B9' }}>
            Connecting...
          </span>
        </div>
      </div>
      <div className="p-3 rounded bg-seaShell d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widgetList-placeholder.svg" alt="" />
          </div>
          <div>
            <p className="fs-13px m-0">Isabelle Ringing</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span className="fs-12px fw-500 rounded px-2 py-1" style={{ color: '#FF7E36' }}>
            In Queue
          </span>
        </div>
      </div>
      <div className="p-3 rounded bg-seaShell d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widgetList-placeholder.svg" alt="" />
          </div>
          <div>
            <p className="fs-13px m-0">Eileen Sideways</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span className="fs-12px fw-500 rounded px-2 py-1" style={{ color: '#FF7E36' }}>
            In Queue
          </span>
        </div>
      </div>
      <div className="p-3 rounded bg-seaShell d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widgetList-placeholder.svg" alt="" />
          </div>
          <div>
            <p className="fs-13px m-0">Rita Book</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span className="fs-12px fw-500 rounded px-2 py-1" style={{ color: '#FF7E36' }}>
            In Queue
          </span>
        </div>
      </div>
      <div className="p-3 rounded bg-seaShell d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widgetList-placeholder.svg" alt="" />
          </div>
          <div>
            <p className="fs-13px m-0">Paige Turner</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span className="fs-12px fw-500 rounded px-2 py-1" style={{ color: '#FF7E36' }}>
            In Queue
          </span>
        </div>
      </div>
      <div className="p-3 rounded bg-seaShell d-flex justify-content-between align-items-center mb-2 gap-3">
        <div className="d-flex gap-2">
          <div>
            <img src="/campaign/widgetList-placeholder.svg" alt="" />
          </div>
          <div>
            <p className="fs-13px m-0">Rhoda Reportk</p>
            <p className="fs-12px m-0">+91 9834527645</p>
          </div>
        </div>
        <div>
          <span className="fs-12px fw-500 rounded px-2 py-1" style={{ color: '#FF7E36' }}>
            In Queue
          </span>
        </div>
      </div>
    </div>
  );
}

export default WidgetCallerList;
