import React, { useState } from 'react';
import Checkbox from '../../../common/components/forms/Checkbox';

function StepperTwoAccodian({ id = '' }) {
  const [open, setOpen] = useState(false);

  const ClickHandler = () => {};

  const ImagePlusClickHandler = () => {};

  return (
    <div>
      <div
        className="d-flex align-items-center justify-content-between py-3"
        style={{ borderBottom: '1px solid #C3CEE9' }}
      >
        <div className="d-flex align-items-center gap-3">
          <div className="cursor-pointer">
            <img
              className="accodian-image-plus"
              src="/sub-and-billing/accodian-plus.svg"
              alt=""
              onClick={ImagePlusClickHandler}
            />
            <img
              className="accodian-image-minus d-none"
              src="/sub-and-billing/accodian-minus.svg"
              alt=""
              onClick={ImagePlusClickHandler}
            />
          </div>
          <div>
            <h4 className="fs-13px fw-500 m-0 cursor-pointer" onClick={ClickHandler}>
              Phone Numbers
            </h4>
          </div>
        </div>
        <div>
          <div>
            <Checkbox id={id} />
          </div>
        </div>
      </div>
      <div
        className={`accdian-content accdian-content-1 accdian-content-opacity ${
          open ? '' : 'd-none'
        }`}
      >
        <ul>
          <li className="px-4 py-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
            <div>
              <Checkbox id="Toll-free-numbers" title="Buy Local/Toll-free Numbers" />
            </div>
          </li>
          <li className="px-4 py-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
            <div>
              <Checkbox id="Buy-Vanity-Numbers" title="Buy Vanity Numbers" />
            </div>
          </li>
          <li className="px-4 py-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
            <div>
              <Checkbox id="Number-Porting" title="Number Porting" />
            </div>
          </li>
          <li className="px-4 py-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
            <div>
              <Checkbox id="Call-Masking" title="Call Masking" />
            </div>
          </li>
          <li className="px-4 py-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
            <div>
              <Checkbox id="Ringtone-Customisation" title="Ringtone Customisation" />
            </div>
          </li>
          <li className="px-4 py-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
            <div>
              <Checkbox id="Bring-Your-Own-Carrier" title="Bring Your Own Carrier" />
            </div>
          </li>
          <li className="px-4 py-3" style={{ borderBottom: '1px solid #C3CEE9' }}>
            <div>
              <Checkbox id="Free-Incoming-Minutes" title="Free Incoming Minutes" />
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default StepperTwoAccodian;
