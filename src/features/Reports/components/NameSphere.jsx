import React from 'react';

function NameSphere({ initial = '', color = '' }) {
  return (
    <div
      className="rounded-circle text-white d-flex align-items-center justify-content-center"
      style={{ width: '24px', height: '24px', background: `${color}` }}
    >
      {initial}
    </div>
  );
}

export default NameSphere;
