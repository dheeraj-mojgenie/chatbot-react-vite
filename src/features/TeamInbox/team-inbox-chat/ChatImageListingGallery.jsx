import React from 'react';

function ChatImageListingGallery() {
  return (
    <div className="chat-right">
      <div className="d-flex align-items-end justify-content-end">
        <div className="chat-cvr d-flex align-items-end justify-content-end w-100 w-md-50">
          <div className="d-flex flex-column align-items-end">
            <span className="text-mist-gray text-secondary d-block ps-4">
              <span className="tick h-3 w-3 d-inline-block me-1" /> Steven Paul, 19:00
            </span>

            <div className="d-flex w-100 justify-content-end align-items-center mt-2">
              <div className="chat-border bg-cyan-blue d-flex flex-column  mb-1">
                <section className="sliders">
                  <button type="button" className="sliders-control prev">
                    <i className="fa-solid fa-chevron-left" />
                  </button>
                  <button type="button" className="sliders-control next">
                    <i className="fa-solid fa-chevron-right" />
                  </button>
                  <div className="sliders-container" data-multislide="true" data-step="4">
                    <div className="sliders-item">
                      <img src="/assets/image-gallery-group.svg" alt="" width="100%" />
                    </div>
                    <div className="sliders-item">
                      <img src="/assets/gallery-2.svg" alt="" width="100%" />
                    </div>
                    <div className="sliders-item">
                      <img src="/assets/gallery-3.svg" alt="" width="100%" />
                    </div>
                    <div className="sliders-item">
                      <img src="/assets/gallery-2.svg" alt="" width="100%" />
                    </div>
                    <div className="sliders-item">
                      <img src="/assets/image-gallery-group.svg" alt="" width="100%" />
                    </div>
                    <div className="sliders-item">
                      <img src="/assets/image-gallery-group.svg" alt="" width="100%" />
                    </div>
                    <div className="sliders-item">
                      <img src="/assets/gallery-3.svg" alt="" width="100%" />
                    </div>
                  </div>
                </section>
                <div className=" p-2 text-center">Sample images</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatImageListingGallery;
