import React from 'react';

function FreeTrailBanner({ background, logo, application, welcomeNote, title, description }) {
  return (
    <div
      className={`d-none d-lg-flex align-items-center py-5 col-6 min-vh-100 bg-${background}`}
    >
      <div
        className="d-flex flex-column justify-content-between col-10 mx-auto my-auto"
      >
        <div className="h-100">
          <div className="d-flex col-5 gap-3 pb-4 mb-5 mt-5">
            <img
              className="col-2"
              src={`/assets/${logo}`}
              alt=""
            />
            <p className="text-white fw-bolder my-3 fs-18px">{application}</p>
          </div>
          <div>
            <p className="fs-20px fw-normal text-white mb-0">{welcomeNote}</p>
            <h3 className="fs-30px fw-500 text-white mt-5 mb-5">{title}</h3>
            <p className="fs-13px fw-normal text-white mb-5">{description}</p>
            { background === 'comm-voice' && (
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#0E5C6D70', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-ruby.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Efficient:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetu</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#0E5C6D70', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trial-credit-card.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Lowcost:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#0E5C6D70', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-stats.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Performance:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#0E5C6D70', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-imac.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Fast:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) }
            { background === 'comm-chat' && (
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#F3D2DD30', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-ruby.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Efficient:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetu</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#F3D2DD30', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trial-credit-card.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Lowcost:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#F3D2DD30', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-stats.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Performance:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#F3D2DD30', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-imac.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Fast:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) }
            { background === 'comm-support' && (
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#ffffff30', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-ruby.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Efficient:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetu</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#ffffff30', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trial-credit-card.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Lowcost:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#ffffff30', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-stats.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Performance:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="rounded-3 p-3" style={{ backgroundColor: '#ffffff30', height: '100%' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trail-imac.svg" alt="" />
                      </div>
                      <div>
                        <p className="fs-13px text-white m-0"><b>Fast:</b> dolor sit amet, consect-etur adipiscing elit. Duis fringilla justo et consectetur.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) }
          </div>
        </div>
      </div>
    </div>
  );
}

export default FreeTrailBanner;
