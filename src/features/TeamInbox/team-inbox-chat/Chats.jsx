import React from 'react';
import moment from 'moment';

import ChatRight from './ChatSupport';
import PrivateNote from '../components/PrivateNote';
import ChatLeftInbox from './ChatCustomerInbox';
import Today from './Today';
import GalleryImageListingSingleImage from '../components/GalleryImageListingSingleImage';
import ChatFileUploadListing from './ChatFileUploadListing';
import GalleryUploadImagesRight from './GalleryUploadImagesRight';
import GalleryUploadImagesLeft from './GalleryUploadImagesLeft';

function Chats({ chat, index, isToday = false, setSelectedImageDetails, contactId }) {
  const getFileImage = (filename) => {
    const fileExtension = filename.split('.').pop();
    if (fileExtension === 'pdf') {
      return 'pdf.svg';
    }
    if (fileExtension === 'png') {
      return 'image-src.svg';
    }
    if (fileExtension === 'docx') {
      return 'word-src.svg';
    }
    if (fileExtension === 'xlsx') {
      return 'excel-src.svg';
    }
    return null;
  };

  const handleDownload = async (fileUrl, fileName) => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);

      link.click();
      document.body.removeChild(link);
    } catch (error) {
      alert('Error while downloading the file:', error);
    }
  };

  if (chat?.agentId != null && chat?.typeId === 1) {
    return (
      <>
        <Today show={isToday && index === 0} /> <ChatRight key={index} chat={chat} />
      </>
    );
  }
  if (chat?.agentId !== null && chat?.typeId === 6) {
    return (
      <>
        <Today show={isToday && index === 0} />
        <PrivateNote key={index} chat={chat} id={index} />
      </>
    );
  }
  if (
    chat?.mediaUrl != null &&
    chat?.typeId === 2 &&
    chat?.username === null &&
    chat?.batchCode === null
  ) {
    // image from Agent
    return (
      <>
        <Today show={isToday && index === 0} />
        <div id="galleryChatArea">
          <GalleryImageListingSingleImage
            key={index}
            chat={chat}
            setSelectedImageDetails={setSelectedImageDetails}
          />
        </div>
      </>
    );
  }
  if (
    chat?.type === 'multiple-attachments' &&
    chat[1] === undefined &&
    chat[0]?.mediaUrl != null &&
    chat[0]?.typeId === 2 &&
    chat[0]?.username !== null
  ) {
    // image from User
    return (
      <>
        <Today show={isToday && index === 0} />
        <div
          className="chat-left"
          key={index}
          onClick={() => {
            setSelectedImageDetails({
              isVisible: true,
              url: chat[0]?.mediaUrl,
              type: 'single-img-from-user',
            });
          }}
        >
          <div className="d-flex flex-row gap-2">
            <div className="avatar min-width-2 h-4 w-4 d-inline-flex align-items-center justify-content-center text-center text  text-uppercase bg-light-blue rounded-circle position-relative fs-3" />
            <div className="d-flex flex-column pt-1">
              <div className="text-mist-gray d-block">
                {chat[0]?.username},{' '}
                {chat[0]?.createdAt && moment(chat[0]?.createdAt)?.format('HH:mm')}
              </div>
              <div className="d-flex w-100 justify-content-end align-items-center mt-2">
                <div className="chat-border bg-cyan-blue d-flex flex-column mb-1">
                  <img height="90" src={chat[0]?.mediaUrl} alt="" />
                  <div className="p-3 text-center">{chat[0]?.fileName}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  if (chat?.mediaUrl != null && chat?.typeId === 3 && chat?.username === null) {
    // File from Agent
    return (
      <>
        <Today show={isToday && index === 0} />
        <ChatFileUploadListing key={index} chat={chat} />
      </>
    );
  }
  if (chat?.mediaUrl != null && chat?.typeId === 3 && chat?.username != null) {
    // File from useer
    return (
      <>
        <Today show={isToday && index === 0} />
        <div className="chat-left" key={index}>
          <div className="d-flex flex-row gap-2">
            <div className="avatar min-width-2 h-4 w-4 d-inline-flex align-items-center justify-content-center text-center text  text-uppercase bg-light-blue rounded-circle position-relative fs-3" />
            <div className="d-flex flex-column pt-1">
              <div className="text-mist-gray d-block">
                {chat?.username}, {chat?.createdAt && moment(chat?.createdAt)?.format('HH:mm')}
              </div>
              <div className="">
                <div className="chat-border bg-cyan-blue p-3 d-flex flex-column align-items-end gap-2 mb-1">
                  <div className="d-flex align-items-center gap-3">
                    <div className="d-flex align-items-center gap-13px align-self-start">
                      <div className="bg-white d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded fw-semibold">
                        {/* <img src="/assets/pdf.svg" alt="" /> */}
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
                          handleDownload(chat?.mediaUrl, chat?.fileName);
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
      </>
    );
  }
  if (chat?.username && chat?.message) {
    // Text message from User
    return (
      <>
        <Today show={isToday && index === 0} />
        <ChatLeftInbox key={index} chat={chat} />
      </>
    );
  }
  if (chat?.type === 'multiple-attachments' && chat?.userid === null) {
    // multiple images from Agent
    return (
      <>
        <Today show={isToday && index === 0} />
        <GalleryUploadImagesRight
          key={index}
          images={chat}
          setSelectedImageDetails={setSelectedImageDetails}
          user={contactId}
        />
      </>
    );
  }
  if (chat?.type === 'multiple-attachments' && chat?.userid !== null) {
    // multiple images from user
    return (
      <>
        <Today show={isToday && index === 0} />
        <GalleryUploadImagesLeft
          key={index}
          images={chat}
          setSelectedImageDetails={setSelectedImageDetails}
          user={contactId}
        />
      </>
    );
  }

  return null;
}

export default Chats;
