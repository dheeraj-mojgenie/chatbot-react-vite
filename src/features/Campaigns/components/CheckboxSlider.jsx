/* eslint-disable no-unused-expressions */
import React, { useState } from 'react';

function CheckboxSlider({ id }) {
  const [active, setActive] = useState(false);

  const disabledStyle = {
    width: '28px',
    borderRadius: '50px',
    background: '#AFB5BF',
    height: '16px',
    position: 'relative',
  };

  const activeStyle = {
    width: '28px',
    borderRadius: '50px',
    background: '#645DF6',
    height: '16px',
    position: 'relative',
  };

  const toggleSwitchDisabled = {
    height: '12px',
    width: '12px',
    borderRadius: '50%',
    background: '#fff',
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    left: '2.5px',
    transition: 'all ease 0.5s',
  };

  const toggleSwitchEnabled = {
    height: '12px',
    width: '12px',
    borderRadius: '50%',
    background: '#fff',
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    left: 'calc(100% - 14px)',
    transition: 'all ease 0.5s',
  };

  const toggleCloseImage = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translateX(-50%) translateY(-50%)',
  };

  // useEffect(() => {
  //   checked === 'true' ? setActive(true) : setActive(false);
  // }, []);

  const onClickHandler = () => {
    setActive(!active);
  };

  return (
    <div>
      <div
        className="toggle-outer cursor-pointer"
        id={id}
        style={active ? activeStyle : disabledStyle}
        onClick={onClickHandler}
      >
        <div className="toggle-switch" style={active ? toggleSwitchEnabled : toggleSwitchDisabled}>
          {active ? (
            <img src="/assets/toggle-check.svg" alt="" style={toggleCloseImage} />
          ) : (
            <img src="/assets/toggle-close.svg" alt="" style={toggleCloseImage} />
          )}
        </div>
      </div>
      <input
        type="checkbox"
        checked={active ? 'checked' : ''}
        className="d-none custom-checkbox"
        readOnly
      />
    </div>
  );
}

export default CheckboxSlider;
