import React from 'react';

function Accordion({ children }) {
  return (
    <div className="accordion accordion-flush d-flex flex-column gap-15px" id="accordionWrapper">
      {children}
    </div>
  );
}

function AccordionItem({ className, children }) {
  return <div className={`accordion-item bg-white shadow-6 rounded ${className}`}>{children}</div>;
}

Accordion.Item = AccordionItem;

function AccordionHeader({ itemId, image, title, desc, hideOnCollapse, children }) {
  return (
    <h2 className="accordion-header pt-3" id={`flush-heading${itemId}`}>
      <button
        className="accordion-button collapsed bg-white rounded shadow-none pb-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target={`#flush-collapse${itemId}`}
        aria-expanded="false"
        aria-controls={`flush-collapse${itemId}`}
      >
        <div className="d-flex align-items-center">
          <div className="d-none d-md-flex align-items-center justify-content-center me-3 align-self-start">
            <img src={image} alt="" />
          </div>
          <div>
            <span className="text-primary d-block d-xl-none fs-15px fw-medium mb-3">
              <div className="d-flex d-md-none align-items-center justify-content-start gap-3 me-3 align-self-start">
                <img src={image} alt="" />
                {title}
              </div>
            </span>
            <p className="text-secondary fs-14px lh-base">{desc}</p>
            {hideOnCollapse ? null : children}
          </div>
        </div>
      </button>
    </h2>
  );
}

Accordion.Header = AccordionHeader;

function AccordionBody({ itemId, children }) {
  return (
    <div className="accordion-body">
      <div
        id={`flush-collapse${itemId}`}
        className="accordion-collapse collapse ms-0 ms-md-50px mb-5"
        aria-labelledby={`flush-heading${itemId}`}
        data-bs-parent="#accordionWrapper"
      >
        {children}
      </div>
    </div>
  );
}

Accordion.Body = AccordionBody;

export default Accordion;
