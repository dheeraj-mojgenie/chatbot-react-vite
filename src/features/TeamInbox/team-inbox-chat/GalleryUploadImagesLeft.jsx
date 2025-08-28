import moment from 'moment';
import React, { useEffect, useState } from 'react';

function GalleryUploadImagesLeft({ images, setSelectedImageDetails, user }) {
  const [showAllImages, setShowAllImages] = useState(false);

  const [urls, setUrls] = useState([]);

  const handleKeyPress = (event) => {
    if (event.key === 'Escape') {
      // User pressed the "Escape" key
      setSelectedImageDetails({ isVisible: false, url: '', type: 'from-user' });
    }
  };

  useEffect(() => {
    setUrls([]);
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
    <div className="chat-left">
      <div className="d-flex flex-row gap-2">
        <div className="avatar min-width-2 h-4 w-4 d-inline-flex align-items-center justify-content-center text-center text  text-uppercase bg-light-blue rounded-circle position-relative fs-3" />
        <div className="d-flex flex-column pt-1">
          <div className="text-mist-gray d-block">
            {user}, {moment(images[0]?.createdAt)?.format('HH:mm')}
          </div>
          <div className="d-flex align-items-end justify-content-start">
            <div className="chat-cvr d-flex align-items-end justify-content-end w-100 w-md-50">
              <div className="d-flex flex-column align-items-end">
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
                                          type: 'from-user',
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
                                            type: 'from-user',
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
                                              type: 'from-user',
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
                                                type: 'from-user',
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
                                    type: 'from-user',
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
      </div>
    </div>
  );
}

export default GalleryUploadImagesLeft;
