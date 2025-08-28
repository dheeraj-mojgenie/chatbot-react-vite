import React, { useRef, useEffect } from 'react';

function ImageExpanded({ selectedImageDetails, setSelectedImageDetails }) {
  const divRef = useRef();

  const handleOutsideClick = (event) => {
    if (divRef.current && !divRef.current.contains(event.target)) {
      // User clicked outside the div
      setSelectedImageDetails({ isVisible: false, url: '', type: 'single-img-from-agent' });
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Escape') {
      // User pressed the "Escape" key
      setSelectedImageDetails({ isVisible: false, url: '', type: 'single-img-from-agent' });
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  if (
    selectedImageDetails?.isVisible === true &&
    (selectedImageDetails?.type === 'single-img-from-user' ||
      selectedImageDetails?.type === 'single-img-from-agent' ||
      selectedImageDetails?.type === 'from-agent' ||
      selectedImageDetails?.type === 'from-user')
  ) {
    return (
      <>
        <div
          className="modal show"
          id="galleryModal"
          //   tabIndex="-1"
          //   role="dialog"
          //   aria-hidden="true"
          style={{ display: 'block' }}
          onClick={(e) => {
            handleOutsideClick(e);
          }}
        >
          <button
            type="button"
            className="close m-0 p-2 px-3 bg-black border-0 text-white position-absolute right-0 fs-20px"
            data-bs-dismiss="modal"
            aria-label="Close"
            onClick={() => {
              setSelectedImageDetails({
                isVisible: false,
                url: '',
                type: 'single-img-from-agent',
              });
            }}
          >
            <span aria-hidden="true">&times;</span>
          </button>
          <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div className="modal-content bg-transparent border-0">
              <div className="modal-body p-0">
                <div
                  id="carouselExample"
                  className="carousel slide carousel-fade"
                  data-bs-ride="false"
                  ref={divRef}
                >
                  <div className="carousel-item active">
                    <img
                      className="d-block w-100"
                      src={selectedImageDetails?.url}
                      alt="First slide"
                    />
                  </div>
                </div>
                <a
                  className="carousel-control-prev d-none"
                  href="#carouselExample"
                  role="button"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true" />
                  <span className="sr-only">Previous</span>
                </a>
                <a
                  className="carousel-control-next d-none"
                  href="#carouselExample"
                  role="button"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon" aria-hidden="true" />
                  <span className="sr-only">Next</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop show" />
      </>
    );
  }
  return null;
}

export default ImageExpanded;
