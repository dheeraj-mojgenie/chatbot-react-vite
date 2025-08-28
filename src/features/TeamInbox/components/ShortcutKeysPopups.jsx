import React, { useEffect, useRef, useState } from 'react';

function ShortcutKeysPopups({ chatTextBoxRef, isInputActive }) {
  const ref = useRef(null);

  const [isStoreResponseVisible, setIsStoreResponseVisible] = useState(false);
  const [isShortcutPressed, setIsShortcutPressed] = useState(false);

  const handleKeyDown = (event) => {
    if (event.shiftKey && event.key === '#') {
      setIsShortcutPressed(true);
      // Your logic here for when Shift + # is pressed
    }
  };

  const handleEscKeyPress = (event) => {
    if (event.key === 'Escape') {
      // User pressed the "Escape" key
      setIsStoreResponseVisible(false);
      setIsShortcutPressed(false);
    }
  };

  const handleClickOutside = (event) => {
    if (chatTextBoxRef?.current && !chatTextBoxRef?.current?.contains(event.target)) {
      setIsStoreResponseVisible(false);
      setIsShortcutPressed(false);
    }
  };

  useEffect(() => {
    if (isInputActive && isShortcutPressed) {
      setIsStoreResponseVisible(true);
    } else {
      setIsStoreResponseVisible(false);
    }
  }, [isInputActive, isShortcutPressed]);

  useEffect(() => {
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keydown', handleEscKeyPress);

    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keydown', handleEscKeyPress);
    };
  }, []);

  return (
    <div
      id="stored-response-shift"
      className={`bg-white shadow collapse shift-box min-width-400 rounded ${
        isStoreResponseVisible ? 'show' : 'd-none'
      }`}
    >
      <ul id="sr-shift" className="sr-shift">
        <div className="sr-box">
          <div className="sr-shift-box">
            <li>
              <div
                ref={ref}
                className="d-flex align-items-center gap-5 mb-0 p-4"
                // role="button"
              >
                <div className="d-flex flex-column justify-content-start align-item-start float-start">
                  <p className="fs-13px fw-medium mb-0">#Welcome</p>
                  <p className="fw-normal fs-13px text-secondary overflow-hidden card-truncate">
                    How to config bot feature Welcome ...
                  </p>
                </div>
                <div className="ms-auto d-flex align-items-center gap-2">
                  <img src="/assets/sr-message.svg" height="20" alt="" />
                  <p className="mb-0 text-primary">General</p>
                </div>
              </div>
            </li>
            <hr className="m-0 border-black o-16" />
            <li>
              <div className="d-flex align-items-center gap-5 mb-0 p-4" role="button">
                <div className="d-flex flex-column justify-content-start align-item-start float-start">
                  <p className="fs-13px fw-medium mb-0">#Welcome</p>
                  <p className="fw-normal fs-13px text-secondary overflow-hidden card-truncate">
                    How to config bot feature Welcome ...
                  </p>
                </div>
                <div className="ms-auto d-flex align-items-center gap-2">
                  <img src="/assets/sr-message.svg" height="20" alt="" />
                  <p className="mb-0 text-primary">General</p>
                </div>
              </div>
            </li>
            <hr className="m-0 border-black o-16" />
            <li>
              <div className="d-flex align-items-center gap-5 mb-0 p-4" role="button">
                <div className="d-flex flex-column justify-content-start align-item-start float-start">
                  <p className="fs-13px fw-medium mb-0">#Welcome</p>
                  <p className="fw-normal fs-13px text-secondary overflow-hidden card-truncate">
                    How to config bot feature Welcome ...
                  </p>
                </div>
                <div className="ms-auto d-flex align-items-center gap-2">
                  <img src="/assets/sr-message.svg" height="20" alt="" />
                  <p className="mb-0 text-primary">General</p>
                </div>
              </div>
            </li>
            <hr className="m-0 border-black o-16" />
          </div>
        </div>
      </ul>
    </div>
  );
}

export default ShortcutKeysPopups;
