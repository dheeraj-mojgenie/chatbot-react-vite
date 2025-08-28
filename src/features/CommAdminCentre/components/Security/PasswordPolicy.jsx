import React, { useState } from 'react';

function PasswordPolicy() {
  const [checked, setChecked] = useState(0);
  return (
    <>
      <p className="text-secondary mb-4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce porta lectus et malesuada
        semper. Phasellus feugiat pulvinar felis, mollis tincidunt lectus mattis in.
      </p>
      <div className="d-flex gap-3 mb-4 overflow-scroll scroll-hidden">
        <input
          type="radio"
          className="btn-check"
          name="options"
          id="option1"
          autoComplete="off"
          defaultChecked
          onChange={() => {}}
        />
        <label
          className={`btn ${
            checked === 0 ? 'btn-black' : 'btn-cyan-blue'
          } d-flex align-items-center rounded-pill py-8px px-17px`}
          htmlFor="option1"
          onClick={() => {
            setChecked(0);
          }}
        >
          Low
        </label>

        <input type="radio" className="btn-check" name="options" id="option2" autoComplete="off" />
        <label
          className={`btn ${
            checked === 1 ? 'btn-black' : 'btn-cyan-blue'
          } d-flex align-items-center rounded-pill py-8px px-17px`}
          htmlFor="option2"
          onClick={() => {
            setChecked(1);
          }}
        >
          Intermediate
        </label>

        <input type="radio" className="btn-check" name="options" id="option3" autoComplete="off" />
        <label
          className={`btn ${
            checked === 2 ? 'btn-black' : 'btn-cyan-blue'
          } d-flex align-items-center rounded-pill py-8px px-17px`}
          htmlFor="option3"
          onClick={() => {
            setChecked(2);
          }}
        >
          Strong
        </label>

        <input type="radio" className="btn-check" name="options" id="option4" autoComplete="off" />
        <label
          className={`btn ${
            checked === 3 ? 'btn-black' : 'btn-cyan-blue'
          } d-flex align-items-center rounded-pill py-8px px-17px`}
          htmlFor="option4"
          onClick={() => {
            setChecked(3);
          }}
        >
          Custom
        </label>
      </div>
      {checked === 0 ? (
        <div className="d-flex flex-column gap-3">
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least 8 characters (20 maximum)</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least one uppercase letter</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/close-gray-fade.svg" alt="" />
            <p className="text-primary o-50 mb-0">At least one lower letter</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/close-gray-fade.svg" alt="" />
            <p className="text-primary o-50 mb-0">At least one number</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/close-gray-fade.svg" alt="" />
            <p className="text-primary o-50 mb-0">At least one of the symbols ! @ # $ % ^ & * ()</p>
          </div>
        </div>
      ) : null}

      {checked === 1 ? (
        <div className="d-flex flex-column gap-3">
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least 8 characters (20 maximum)</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least one uppercase letter</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least one lower letter</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/close-gray-fade.svg" alt="" />
            <p className="text-primary o-50 mb-0">At least one number</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/close-gray-fade.svg" alt="" />
            <p className="text-primary o-50 mb-0">At least one of the symbols ! @ # $ % ^ & * ()</p>
          </div>
        </div>
      ) : null}

      {checked === 2 ? (
        <div className="d-flex flex-column gap-3">
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least 8 characters (20 maximum)</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least one uppercase letter</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least one lower letter</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least one number</p>
          </div>
          <div className="d-flex gap-2">
            <img src="/svg/icons/check-gray.svg" alt="" />
            <p className="text-primary mb-0">At least one of the symbols ! @ # $ % ^ & * ()</p>
          </div>
        </div>
      ) : null}

      {checked === 3 ? (
        <div className="d-flex flex-column gap-3">
          <div className="d-flex gap-2 align-items-center form-check">
            <input
              className="form-check-input mt-0"
              type="checkbox"
              defaultValue=""
              id="flexCheckCharecterLength"
            />
            <label
              className="text-primary mb-0 form-check-label d-flex gap-2 align-items-center"
              htmlFor="flexCheckCharecterLength"
            >
              At least{' '}
              <input
                type="text"
                className="form-control bg-white w-26px h-26px w-md-40px h-md-40px text-center"
                id="passwordMinLength"
                placeholder="8"
                maxLength={2}
              />
              characters (
              <input
                type="text"
                className="form-control bg-white w-26px h-26px w-md-40px h-md-40px text-center"
                id="passwordMaxLength"
                placeholder="20"
                maxLength={2}
              />{' '}
              maximum)
            </label>
          </div>
          <div className="d-flex gap-2 align-items-center form-check">
            <input
              className="form-check-input mt-0"
              type="checkbox"
              defaultValue=""
              id="flexCheckUpperCase"
            />
            <label htmlFor="flexCheckUpperCase" className="text-primary mb-0">
              At least one uppercase letter
            </label>
          </div>
          <div className="d-flex gap-2 align-items-center form-check">
            <input
              className="form-check-input mt-0"
              type="checkbox"
              defaultValue=""
              id="flexCheckLowerCase"
            />
            <label htmlFor="flexCheckLowerCase" className="text-primary mb-0">
              At least one lower letter
            </label>
          </div>
          <div className="d-flex gap-2 align-items-center form-check">
            <input
              className="form-check-input mt-0"
              type="checkbox"
              defaultValue=""
              id="flexCheckNumber"
            />
            <label htmlFor="flexCheckNumber" className="text-primary mb-0">
              At least one number
            </label>
          </div>
          <div className="d-flex gap-2 align-items-center form-check">
            <input
              className="form-check-input mt-0"
              type="checkbox"
              defaultValue=""
              id="flexCheckSymbols"
            />
            <label
              htmlFor="flexCheckSymbols"
              className="text-primary d-flex gap-2 align-items-center mb-0"
            >
              At least one of the symbols{' '}
              <input
                type="text"
                className="form-control bg-white max-w-170px h-26px h-md-40px text-center"
                id="passwordMaxLength"
                placeholder="! @ # $ % ^ & * ()"
                maxLength={10}
              />
            </label>
          </div>
        </div>
      ) : null}
    </>
  );
}

export default PasswordPolicy;
