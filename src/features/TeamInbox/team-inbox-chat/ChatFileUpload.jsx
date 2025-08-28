import React from 'react';
import { getFileType } from '../../../common/helpers/utils';

function ChatFileUpload({ text, attachedFilesDetails, setAttachedFilesDetails, file }) {
  const getFileImage = () => {
    const type = getFileType(text);

    if (type === 'pdf') {
      return 'pdf.svg';
    }
    if (type === 'png') {
      return 'image-src.svg';
    }
    if (type === 'docx') {
      return 'word-src.svg';
    }
    if (type === 'xlsx') {
      return 'excel-src.svg';
    }
    return null;
  };

  const deleteValue = async (itemToRemove) => {
    const updatedArray = await attachedFilesDetails?.files.filter(
      (value) => value.id !== itemToRemove
    );
    setAttachedFilesDetails({ ...attachedFilesDetails, files: updatedArray });
  };

  return (
    <div
      className="d-flex align-items-center gap-3 alert shadow-1 p-2 rounded alert-upload alert-dismissible fade show "
      role="alert"
    >
      <img src={`/assets/${getFileImage(text)}`} alt="" />
      <p className="mb-0 fs-13px text-primary">{text}</p>
      <a
        className="file-remove"
        // data-bs-dismiss="alert"
        // aria-label="Close"
        href="/#"
        onClick={(e) => {
          e.preventDefault();
          deleteValue(file.id);
        }}
      >
        <img src="/assets/upload-close.svg" alt="" />
      </a>
    </div>
  );
}

export default ChatFileUpload;
