import React from 'react';

function ArticleListing({ classarticle, onClick, mediaUrl, title, message }) {
  return (
    <div
      className={classarticle}
      onClick={() => {
        onClick();
      }}
    >
      <div className="d-flex align-items-center justify-content-center p-3 shadow rounded bg-white mt-3 gap-2 shadow-2 article-hover article-right">
        <div>
          <a
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <img src={mediaUrl || '/assets/g-building.svg'} alt="" width="40px" height="40px" />
          </a>
        </div>
        <div className="d-flex flex-column gap-2" style={{ maxWidth: '100%', overflow: 'hidden' }}>
          <div className="text-primary fw-medium">{title} </div>
          <div className="text-truncate fs-12px">{message}</div>
        </div>
        <div className="ms-auto">
          <a
            href="/#"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <img src="/assets/next-arrow.svg" alt="" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default ArticleListing;
