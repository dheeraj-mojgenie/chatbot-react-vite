import moment from 'moment';
import React, { useEffect, useState } from 'react';

function GalleryUploadImagesRight({ images, setSelectedImageDetails, user }) {
  const [showAllImages, setShowAllImages] = useState(false);

  const [urls, setUrls] = useState([]);

  const handleKeyPress = (event) => {
    if (event.key === 'Escape') {
      // User pressed the "Escape" key
      setSelectedImageDetails({ isVisible: false, url: '', type: 'from-agent' });
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  useEffect(() => {
    if (images) {
      setUrls([]);
      images?.map((e) => setUrls((prevArray) => [...prevArray, e?.mediaUrl]));
    }
  }, [images]);

  useEffect(() => {
    setShowAllImages(false);
  }, [user]);

  return (
    <div className="chat-right ">
      <div className="d-flex align-items-end justify-content-end">
        <div className="chat-cvr d-flex align-items-end justify-content-end w-100 w-md-50">
          <div className="d-flex flex-column align-items-end">
            <span className="text-mist-gray text-secondary d-block ps-4">
              <span className="tick h-3 w-3 d-inline-block me-1" /> {user},{' '}
              {moment(images[0]?.createdAt)?.format('HH:mm')}
            </span>

            <div className="d-flex w-100 justify-content-end align-items-center mt-2">
              <div className="chat-border bg-cyan-blue d-flex flex-column  mb-1">
                <section className="">
                  <div id="image-gallery" className={showAllImages ? 'd-none' : ''}>
                    <div className="img-gallery">
                      <div className="d-flex gap-2 mb-2">
                        {urls?.map((url, index) => {
                          if (index < 2) {
                            return (
                              <div className="gal-img" key={index}>
                                <img
                                  src={url}
                                  alt=""
                                  width="100%"
                                  onClick={() => {
                                    setSelectedImageDetails({
                                      isVisible: true,
                                      url,
                                      type: 'from-agent',
                                    });
                                  }}
                                />
                              </div>
                            );
                          }
                          return null;
                        })}
                      </div>

                      <div className="d-flex img-gallery gap-2">
                        {urls?.map((url, index) => {
                          if (urls?.length > 2) {
                            if ((index === 2 || index === 3) && urls?.length <= 4) {
                              return (
                                <div className="gal-img" key={index}>
                                  <img
                                    src={url}
                                    alt=""
                                    width="100%"
                                    onClick={() => {
                                      setSelectedImageDetails({
                                        isVisible: true,
                                        url,
                                        type: 'from-agent',
                                      });
                                    }}
                                  />
                                </div>
                              );
                            }
                            if ((index === 2 || index === 3) && urls?.length > 4) {
                              if (index === 2) {
                                return (
                                  <div className="gal-img" key={index}>
                                    <img
                                      src={url}
                                      alt=""
                                      width="100%"
                                      onClick={() => {
                                        setSelectedImageDetails({
                                          isVisible: true,
                                          url,
                                          type: 'from-agent',
                                        });
                                      }}
                                    />
                                  </div>
                                );
                              }

                              if (index === 3) {
                                return (
                                  <div className="gal-img" key={index}>
                                    <div
                                      className="image-more"
                                      onClick={() => {
                                        setShowAllImages(true);
                                      }}
                                    >
                                      <img
                                        src={urls[3]}
                                        alt=""
                                        width="100%"
                                        onClick={() => {
                                          setSelectedImageDetails({
                                            isVisible: true,
                                            url,
                                            type: 'from-agent',
                                          });
                                        }}
                                      />
                                      <div
                                        className="centered cursor-pointer"
                                        id="gallery-btn"
                                        style={urls?.length > 4 ? {} : { display: 'none' }}
                                      >
                                        {parseInt(urls?.length, 10) - 4}+ Images
                                      </div>
                                    </div>
                                  </div>
                                );
                              }
                            }
                            return null;
                          }
                          return null;
                        })}
                      </div>
                      {/* <div className=" p-2 text-center">Sample images</div> */}
                    </div>
                  </div>
                  <div className={showAllImages ? 'show-more' : 'd-none '}>
                    <div id="gallery-lightbox" className="row">
                      {urls?.map((url, index) => (
                        <div className="show-img" key={index}>
                          <img
                            width="100%"
                            height="90"
                            src={url}
                            alt="First slide"
                            onClick={() => {
                              setSelectedImageDetails({
                                isVisible: true,
                                url,
                                type: 'from-agent',
                              });
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GalleryUploadImagesRight;
