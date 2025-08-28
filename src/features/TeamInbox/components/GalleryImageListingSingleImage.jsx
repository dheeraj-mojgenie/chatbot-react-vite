import moment from 'moment';
import React, { useEffect } from 'react';

function GalleryImageListingSingleImage({ chat, setSelectedImageDetails }) {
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

  return (
    <div className="chat-right">
      <div className="d-flex align-items-end justify-content-end">
        <div className="chat-cvr d-flex align-items-end justify-content-end w-100 w-md-50">
          <div className="d-flex flex-column align-items-end">
            <span className="text-mist-gray text-secondary d-block ps-4">
              <span className="tick h-3 w-3 d-inline-block me-1" />
              {chat?.agentId}, {chat?.createdAt && moment(chat?.createdAt)?.format('HH:mm')}
            </span>

            <div className="d-flex w-100 justify-content-end align-items-center mt-2">
              <div
                className="chat-border bg-cyan-blue d-flex flex-column mb-1"
                onClick={() => {
                  setSelectedImageDetails({
                    isVisible: true,
                    url: chat?.mediaUrl,
                    type: 'single-img-from-agent',
                  });
                }}
              >
                <img height="90" src={chat?.mediaUrl} alt="" />
                <div className="p-3 text-center">{chat?.fileName}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GalleryImageListingSingleImage;
