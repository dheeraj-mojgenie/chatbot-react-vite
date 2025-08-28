import React from 'react';

function Breadcrumb({ data }) {
  // Example
  // const path = {
  //     items: [
  //         { item: "Home", url: "/" },
  //         { item: "About", url: "/About" },
  //     ],
  //     current: "Details",
  // };
  return (
    <nav
      style={{
        '--bs-breadcrumb-divider': 'url(/svg/icons/arrow-forward.svg)',
      }}
      className="mb-2"
      aria-label="breadcrumb"
    >
      <ol className="breadcrumb fs-16px mb-0">
        {data.items?.map((i, index) => (
          <li key={index} className="breadcrumb-item">
            <a href={i.url}>{i.name}</a>
          </li>
        ))}
        <li className="breadcrumb-item text-primary fw-medium fs-17px active" aria-current="page">
          {data.current}
        </li>
      </ol>
    </nav>
  );
}

export default Breadcrumb;
