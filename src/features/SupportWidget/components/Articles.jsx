import React from 'react';
import ArticleListing from './ArticleListing';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';

function Articles({ show, onClick, onClickContactUs }) {
  if (show) {
    return (
      <div className="accordion-body rounded-bottom contact-form-article" id="contact-article">
        <div className="pt-3 px-4">
          <div className="ms-auto">
            <SearchWithBorder
              placeholderText="Search Article"
              onChange={() => {}}
              clearBtn={() => {}}
            />
          </div>
        </div>
        <hr />
        <div className="pt-2 px-xl-4 px-md-3 px-sm-3 pe-lg-2 related-article">
          <h6 className="fs-14 fw-600">Related Articles</h6>

          {/* <!-- articles list --> */}
          <ArticleListing
            img="/assets/sample-article.svg"
            heading="Sample article"
            desc="Lorem ipsum dolor..."
            classarticle="sample-article"
            onClick={() => onClick()}
          />

          <ArticleListing
            img="/assets/financial-article.svg"
            heading="Financial report 2022"
            desc="Lorem ipsum dolor"
            classarticle=""
            onClick={() => onClick()}
          />

          <ArticleListing
            img="/assets/omnichannel-article.svg"
            heading="Omnichannel walkthr...."
            desc="Lorem ipsum dolor"
            classarticle=""
            onClick={() => onClick()}
          />
          <button
            className="bg-white sample-article border border-border-active border-1 text-blue-active w-100 mt-4 fw-500 fs-14 cursor-pointer rounded p-2 mt-5 contact-us"
            type="submit"
            value=""
            onClick={onClickContactUs}
          >
            Contact US
          </button>
          <p className="text-center mt-4 text-dark-blue-bb">
            <span className="powered-label">Powered by, Gsoftcomm</span>
          </p>
        </div>
      </div>
    );
  }
  return <div />;
}

export default Articles;
