import React from 'react';
import ChatFileUploadListing from '../team-inbox-chat/ChatFileUploadListing';

function UploadedFile({ attachedFilesDetails }) {
  return (
    <div id="fileListingChatBox" className={attachedFilesDetails?.isSend ? '' : '"d-none"'}>
      {attachedFilesDetails?.files?.length > 0 &&
        attachedFilesDetails?.files?.map((file, index) => (
          <ChatFileUploadListing img="/assets/word-src.svg" key={index} text={file?.name} />
        ))}
    </div>
  );
}

export default UploadedFile;
