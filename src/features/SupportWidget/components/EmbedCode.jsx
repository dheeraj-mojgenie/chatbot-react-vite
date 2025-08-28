import React from 'react';

function EmbedCode() {
  return (
    <div
      className="tab-pane fade"
      id="tab-embed-code"
      role="tabpanel"
      aria-labelledby="embed-code-tab"
    >
      <div className="scroll-wrap scroll-custom p-1 pe-3">

        <div className="embed-code mt-4">
          <p className="mt-2">
            Embed the widget by
            {' '}
            <b>paste</b>
            {' '}
            the below widget code
            into your website.
          </p>
          <div className="bg-soft-peach rounded mt-3">
            <div
              className="code-border-bottom bg-dark-gray-blue d-flex justify-content-between align-items-center p-4 rounded-top position-relative"
            >
              <div className="fw-medium text-white">
                <img src="/assets/widget-code.svg" alt="" />
              </div>
              <a
                href="/#"
                onClick={(e) => { e.preventDefault(); }}
                className="bg-white rounded p-2 text-primary fs-12px copy-button copy-identifier copy-widget"
                role="button"
              >
                <img
                  className="me-1"
                  src="/assets/CopySimpleblack.svg"
                  alt=""
                />
                Copy
              </a>
            </div>
            <div
              className="card-body bg-dark-gray-blue rounded-bottom p-4"
            >
              <div className="app widget-embed text-white">
                <div>
                  {`// Copy the below lines under window.fcWidget.init inside
                  initFreshChat`}
                  <br />
                  {`window.fcWidget.setExternalId("john.doe1987");<br />
              // To set agent name`}
                  <br />
                  {`window.fcWidget.agent.setFirstName("John");<br />
              // To set agent email`}
                  <br />
                  {` window.fcWidget.agent.setEmail("john.doe@gmail.com");<br />
              // To set agent properties`}

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>

  );
}

export default EmbedCode;
