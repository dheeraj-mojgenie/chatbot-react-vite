import React from 'react';
import ChatFileUpload from '../team-inbox-chat/ChatFileUpload';

function AttachedFilesChatBox({ attachedFilesDetails, setAttachedFilesDetails }) {
  return (
    <div
      id="attachedFilesChatBox"
      className={`p-3 p-lg-3 position-relative w-100 ${
        attachedFilesDetails.files.length > 0 ? '' : 'd-none'
      }`}
    >
      <div className="horizontal-scroll d-flex gap-2">
        {attachedFilesDetails.files.length > 0 ? (
          <>
            {attachedFilesDetails.files.map((file, index) => (
              <ChatFileUpload
                text={file.name}
                key={index}
                file={file}
                setAttachedFilesDetails={setAttachedFilesDetails}
                attachedFilesDetails={attachedFilesDetails}
              />
            ))}
          </>
        ) : null}
      </div>
    </div>
  );
}

export default AttachedFilesChatBox;
