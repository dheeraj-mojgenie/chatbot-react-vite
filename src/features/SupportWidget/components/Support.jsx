import React, { useState } from 'react';
import { Tooltip } from 'react-tooltip';
import '../../../styles/tooltipStyling.css';

import Articles from './Articles';
import ContactUs from './ContactUs';
import ArticleDetails from './ArticleDetails';

function Support() {
  const [showArticles, setShowArticles] = useState(true);
  const [showContactUs, setShowContactUs] = useState(false);
  const [showArticleDetails, setShowArticleDetails] = useState(false);

  return (
    <div className="col-lg-3 col-sm-12 right-sec d-none d-lg-block">
      <div className="d-flex justify-content-between align-item-center mb-4 mb-lg-0 px-4 pt-4 px-lg-0 pt-lg-0">
        <div className="d-block d-lg-none">
          <p className="fs-14px fw-medium text-primary mb-0 main-head">
            <a
              id="rgt-btn"
              className="rgt-btn text-dark d-lg-none d-sm-block fw-medium"
              href="/#"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
            </a>{' '}
            Chat widget
          </p>
        </div>
      </div>
      <div className="bg-tranparent rounded-top border-0 fs-12px p-3 p-xl-3 p-lg-3 p-md-2 p-sm-2 pb-3 mt-3 pe-xl-5 pb-xl-4 pe-2">
        <div className="border-0 shadow-8 rounded-bottom">
          <div className="change d-flex align-items-center p-3 py-4 fs-12px shadow-8 bg-blue-lotus rounded-top">
            <div id="heading">
              <div className="d-flex align-items-center text-white justify-content-center gap-3">
                <img src="/assets/headphone.svg" alt="" />
                <div className="d-flex flex-column">
                  <span className="text-white fs-16px">Your Support Assistant</span>
                  <span className="font-13 text-white-smoke opacity-75">How can we help?</span>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-wrap-right scroll-custom">
            <div className="rounded-bottom">
              {/* <!-- articles --> */}
              <Articles
                show={showArticles}
                onClick={() => {
                  setShowArticles(false);
                  setShowArticleDetails(true);
                }}
                onClickContactUs={() => {
                  setShowArticles(false);
                  setShowContactUs(true);
                }}
              />

              {/* <!-- article detail start --> */}
              <ArticleDetails
                show={showArticleDetails}
                onClose={() => {
                  setShowArticles(true);
                  setShowArticleDetails(false);
                }}
              />
              {/* <!-- article detail end --> */}

              {/* <!-- contact article start --> */}
              <ContactUs
                show={showContactUs}
                onClose={() => {
                  setShowContactUs(false);
                  setShowArticles(true);
                }}
              />
              {/* <!-- contact article end --> */}
            </div>
          </div>
        </div>
      </div>

      <div className="ask-btn mb-2 text-end me-5">
        <a
          href="/#"
          className="btn bg-blue-active rounded-circle text-white px-2 py-1 need-ask"
          tabIndex="-1"
          role="button"
          data-bs-container="body"
          data-bs-toggle="popover"
          data-bs-trigger="hover focus"
          data-bs-placement="left"
          data-bs-content="Need help?"
          data-tooltip-id="tooltip-Needhelp"
        >
          <img src="/assets/Qicon.svg" alt="" />
          <Tooltip
            id="tooltip-Needhelp"
            content="Need help?"
            place="right"
            className="example-container"
            classNameArrow="example-arrow"
          />
        </a>
      </div>
    </div>
  );
}

export default Support;
