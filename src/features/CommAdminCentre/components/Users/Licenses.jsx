import React from 'react';
import { Link } from 'react-router-dom';
import Product from '../Profile/Product';
import SuccessBadge from '../../../../common/components/badges/SuccessBadge';
import Checkbox from '../../../../common/components/forms/Checkbox';

function Licenses() {
  return (
    <div>
      <p className="fs-12px text-secondary mb-1">Account</p>
      <div className="d-flex flex-column flex-md-row justify-content-between">
        <div className="d-flex align-items-center w-100 w-md-50 w-md-auto gap-10px mb-4">
          <Link
            className="text-decoration-none fw-medium text-break fs-14px text-blue-active me-1"
            to="/"
          >
            abcinternational.comm.com
          </Link>
          <button
            type="button"
            className="btn p-0"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-html="true"
            data-bs-title="This is the Account url. You can <br/> click on it to open the product."
          >
            <img className="cursor-pointer o-85-hover" src="/svg/icons/info-gray.svg" alt="" />
          </button>
          <button
            type="button"
            className="btn p-0"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-html="true"
            data-bs-title="Click to copy"
          >
            <img className="cursor-pointer o-85-hover" src="/svg/icons/copy-gray.svg" alt="" />
          </button>
        </div>
        <div className="d-flex align-items-center gap-10px mb-4">
          <img src="/svg/icons/licence.svg" alt="" />
          <Link className="text-decoration-none fs-14px text-blue-active me-1" to="/">
            Manage license
          </Link>
        </div>
      </div>
      <div className="d-none d-flex flex-column flex-md-row align-items-md-center justify-content-between">
        <div className="d-flex gap-3 justify-content-between col-11 w-md-auto">
          <Product icon="/svg/icons/mic.svg" title="Comm Voice" status="Active" />
          <div className="d-block d-md-none">
            <SuccessBadge title="PUBLISHED" />
          </div>
        </div>
        <div className="d-flex align-items-center gap-5 btn-group dropup align-self-start align-self-md-end ms-50px">
          <div className="d-none d-md-block">
            <SuccessBadge title="PUBLISHED" />
          </div>
          <div className="d-flex align-items-center">
            <Checkbox title="Supervisor" id="1" />
            <button
              type="button"
              className="btn"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-html="true"
              data-bs-title="User can control admin <br/> settings of this products"
            >
              <img src="/svg/icons/info-gray-alt.svg" alt="" width="18" height="18" />
            </button>
          </div>
        </div>
      </div>
      <hr className="border-blue-shade " />
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between">
        <div className="d-flex gap-3 justify-content-between col-11 w-md-auto">
          <Product icon="/svg/icons/chat.svg" title="Comm Chat" status="Active" />
          <div className="d-block d-md-none">
            <SuccessBadge title="PUBLISHED" />
          </div>
        </div>
        <div className="d-flex align-items-center gap-5 btn-group dropup align-self-start align-self-md-end ms-50px">
          <div className="d-none d-md-block">
            <SuccessBadge title="PUBLISHED" />
          </div>
          <div className="d-flex align-items-center">
            <Checkbox title="Supervisor" id="2" />
            <button
              type="button"
              className="btn"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-html="true"
              data-bs-title="User can control admin <br/> settings of this products"
            >
              <img src="/svg/icons/info-gray-alt.svg" alt="" width="18" height="18" />
            </button>
          </div>
        </div>
      </div>
      <hr className="border-blue-shade" />
      <div className="d-none d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4">
        <div className="d-flex gap-3 justify-content-between col-11 w-md-auto">
          <Product
            icon="/svg/icons/headphone.svg"
            title="Comm Support"
            status="Last active: 2min ago"
          />
          <div className="d-block d-md-none">
            <SuccessBadge title="PUBLISHED" />
          </div>
        </div>
        <div className="d-flex align-items-center gap-5 btn-group dropup align-self-start align-self-md-end ms-50px">
          <div className="d-none d-md-block">
            <SuccessBadge title="PUBLISHED" />
          </div>
          <div className="d-flex align-items-center">
            <Checkbox title="Supervisor" id="3" />
            <button
              type="button"
              className="btn"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-html="true"
              data-bs-title="User can control admin <br/> settings of this products"
            >
              <img src="/svg/icons/info-gray-alt.svg" alt="" width="18" height="18" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Licenses;
