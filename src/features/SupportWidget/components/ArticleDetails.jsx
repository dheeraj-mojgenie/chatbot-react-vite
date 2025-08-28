import React from 'react';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

function ArticleDetails({ show, onClose }) {
  if (show) {
    return (
      <div className="accordion-body rounded-bottom p-0 sample-article-new">
        <div className="d-flex bg-light-blue-bg justify-content-between p-3 align-items-center">
          <div className="d-flex align-items-center gap-2">
            <div className="p-1 rounded sample-back" onClick={onClose}>
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <img src="/assets/ArrowLeft.svg" alt="" />
              </a>
            </div>
            <div className="">
              <img src="/assets/sample-article2.svg" alt="" />
            </div>
            <div className="">
              <p className="fw-500 mb-0">Sample article</p>
            </div>
          </div>
          <div className="">
            <a
              href="/#"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <div
                role="button"
                data-bs-toggle="tooltip"
                data-bs-title="Open in new Browser"
                data-bs-placement="top"
                className="d-block"
                data-tooltip-id="tooltip-copy"
              >
                <img src="/assets/CopySimpleblack.svg" alt="" />
                <Tooltip id="tooltip-copy" content="Open in new Browser" place="top" />
              </div>
            </a>
          </div>
        </div>

        <div className="p-4">
          <p className="fs-13px">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sem urna, condimentum
            sed nisl ac, rhoncus convallis diam. Duis elit lacus, ornare et odio in, lobortis
            sagittis sapien. Mauris sollicitudin, ante eget facilisis semper, sapien lectus
            scelerisque tortor, et interdum nibh odio sed tellus. Donec eleifend est ut dui porta,
            at lacinia lectus porta. Aenean faucibus efficitur gravida. Nulla sed dolor at mauris
            mollis tincidunt dignissim at purus.
          </p>

          <p className="fs-13px">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sem urna, condimentum
            sed nisl ac, rhoncus convallis diam. Duis elit lacus, ornare et odio in, lobortis
            sagittis sapien.
          </p>
          <div className="d-flex justify-content-center gap-3 mb-4">
            <button
              className="bg-white border border-bor-dot-blue border-1 text-black mt-4 fw-500 fs-14 rounded p-2 btn-blue-hover"
              type="submit"
              value=""
            >
              <img src="/assets/ThumbsUp.svg" alt="" /> Helpful
            </button>
            <button
              className="bg-white border border-bor-dot-blue border-1 text-black mt-4 fw-500 fs-14 rounded p-2 btn-blue-hover"
              type="submit"
              value=""
            >
              <img src="/assets/ThumbsDown.svg" alt="" /> Not Helpful
            </button>
          </div>
          <p className="text-center mt-4 text-dark-blue-bb">
            Powered by, <b>Gsoftcomm</b>
          </p>
        </div>
      </div>
    );
  }
  return <div />;
}

export default ArticleDetails;
