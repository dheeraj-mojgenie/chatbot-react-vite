import React from 'react';
import moment from 'moment';

import { getFileType } from '../../../common/helpers/utils';

function ChatFileUploadListing({ chat }) {
  const getFileImage = () => {
    const type = getFileType(chat?.fileName);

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

  const handleDownload = async (fileUrl) => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = chat?.fileName;
      document.body.appendChild(link);

      link.click();
      document.body.removeChild(link);
    } catch (error) {
      alert('Error while downloading the file:', error);
    }
  };

  return (
    <div className="chat-right">
      <div className="d-flex  align-items-start">
        <div className="chat-cvr d-flex align-items-end w-100 justify-content-end">
          <div className="d-flex flex-column align-items-end">
            <span className="text-mist-gray text-secondary d-block ps-4 ">
              {' '}
              <span className="tick h-3 w-3 d-inline-block me-1" /> {chat?.agentId},{' '}
              {chat?.createdAt && moment(chat?.createdAt).format('HH:mm')}
            </span>
            <div className="d-flex w-100 justify-content-end align-items-center mt-2">
              <div className="chat-border bg-cyan-blue p-3 d-flex flex-column align-items-end gap-2 mb-1">
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center gap-13px align-self-start">
                    <div className="bg-white d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded fw-semibold">
                      <img src={`/assets/${getFileImage(chat?.fileName)}`} alt="" />
                    </div>
                  </div>
                  <div>
                    <p className="mb-0 text-primary">{chat?.fileName}</p>
                  </div>
                  <div>
                    <a
                      href="/#"
                      onClick={(e) => {
                        e.preventDefault();
                        handleDownload(chat?.mediaUrl);
                      }}
                    >
                      <img src="/assets/download-file.svg" alt="" />
                    </a>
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

export default ChatFileUploadListing;
