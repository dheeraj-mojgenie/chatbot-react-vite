import React from 'react';

function ChatImageListing({ file, attachedImageDetails, setAttachedImageDetails }) {
  const deleteValue = (itemToRemove) => {
    const updatedArray = attachedImageDetails?.images.filter((value) => value.id !== itemToRemove);
    setAttachedImageDetails({ images: updatedArray, isSend: attachedImageDetails?.isSend });
  };

  return (
    <div className="d-flex align-items-center alert  p-0  alert-dismissible fade show" role="alert">
      <img className="rounded" height="38" src={URL.createObjectURL(file.file)} alt="" />
      <a
        className="image-remove"
        // data-bs-toggle="tooltip"
        // data-bs-title="Remove"
        // data-bs-dismiss="alert"
        // aria-label="Close"
        href="/#"
        onClick={(e) => {
          e.preventDefault();
          deleteValue(file.id);
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 0C4.47708 0 0 4.47708 0 10C0 15.5229 4.47708 20 10 20C15.5229 20 20 15.5229 20 10C20 4.47708 15.5229 0 10 0ZM14.9988 14.1154L14.1146 14.9988L10 10.8846L5.88583 14.9988L5.00125 14.1154L9.11625 10.0004L5.00125 5.88542L5.88458 5.00125L10 9.11667L14.1158 5.00125L14.9988 5.88542L10.8842 10.0004L14.9988 14.1154Z"
            fill="black"
            fillOpacity="0.54"
          />
        </svg>
      </a>
    </div>
  );
}

export default ChatImageListing;
