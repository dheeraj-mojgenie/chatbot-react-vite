import React from 'react';
import ChatImageListing from '../team-inbox-chat/ChatImageListing';

function AttachedImagesChatBox({ attachedImageDetails, setAttachedImageDetails }) {
  return (
    <div
      id="attachedImagesChatBox"
      className={`p-3 p-lg-3 position-relative w-100 ${
        attachedImageDetails?.images?.length > 0 ? '' : 'd-none'
      }`}
    >
      <div className="horizontal-scroll d-flex gap-2">
        {attachedImageDetails.images.map((file, index) => (
          <ChatImageListing
            key={index}
            file={file}
            attachedImageDetails={attachedImageDetails}
            setAttachedImageDetails={setAttachedImageDetails}
          />
        ))}
      </div>
    </div>
  );
}

export default AttachedImagesChatBox;
