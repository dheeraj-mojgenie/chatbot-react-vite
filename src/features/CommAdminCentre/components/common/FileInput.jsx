import React, { useEffect, useRef, useState } from 'react';
import MomentaryFileUpload from '../../../../common/api-collection/Common/MomentaryFileUpload';

function FileInput({ className, title, desc, callBack, imgSrc }) {
  const [imageSrc, setImageSrc] = useState(null);
  const inputRef = useRef(null);

  const handleFileInputChange = (event) => {
    const file = event.target.files[0];

    const formData = new FormData();
    formData.append('upload_file', event.target.files[0]);
    MomentaryFileUpload(formData)
      .then((response) => {
        callBack(response?.data?.data?.attributes);
      })
      .catch(() => {});

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageSr = e.target.result;
      setImageSrc(imageSr);
    };
    reader.readAsDataURL(file);
  };

  function open() {
    inputRef.current.click();
  }

  useEffect(() => {
    if (imgSrc) {
      setImageSrc(imgSrc);
    }
  }, [imgSrc]);

  return (
    <div
      className={`${className} rounded shadow-6 d-flex bg-white o-85-hover cursor-pointer`}
      onClick={() => {
        open();
      }}
    >
      <input
        ref={inputRef}
        onChange={(e) => handleFileInputChange(e)}
        style={{ display: 'none' }}
        type="file"
        name=""
        id=""
        accept="image/*"
      />
      <img
        className="rounded-circle object-fit-cover"
        width="50"
        height="50"
        src={imageSrc || '/svg/icons/camera-rounded.svg'}
        alt=""
      />
      <div className="d-flex flex-column">
        <p className="text-primary fw-medium mb-2">{title}</p>
        <p className="text-secondary mb-0">{desc}</p>
      </div>
    </div>
  );
}

export default FileInput;
