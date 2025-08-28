import React from 'react';
import { Helmet } from 'react-helmet';

function LayoutWithoutMenu({ children, title, favIcon }) {
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <link rel="icon" type="image/svg+xml" href={favIcon} />
      </Helmet>
      <main className="page d-flex flex-column position-relative vh-100 scroll-custom bg-white">
        <div className="">{children}</div>
      </main>
    </>
  );
}

export default LayoutWithoutMenu;
