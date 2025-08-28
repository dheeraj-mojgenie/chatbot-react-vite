import React from 'react';
import Product from './Product';

function OtherProducts() {
  return (
    <div className="rounded bg-thin-gray w-100 p-10px pt-md-23px px-md-26px pb-md-24px">
      <p className="mb-4 fw-medium text-primary">
        Experience other products. let create based on your choice
      </p>
      <div className="d-flex justify-content-between">
        <div className="d-flex flex-row gap-sm-38px gap-20px flex-wrap col-12">
          <Product
            className="col-lg-2 col-md-5 col-11"
            icon="/svg/icons/chat.svg"
            title="Comm Chat"
            status=""
            shadow
          />
          <Product
            className="col-lg-2 col-md-5 col-11"
            icon="/svg/icons/headphone.svg"
            title="Comm Support"
            status=""
            shadow
          />
          <Product
            className="col-lg-2 col-md-5 col-11"
            icon="/svg/icons/mic.svg"
            title="Comm Voice"
            status=""
            shadow
          />
          <Product
            className="col-lg-2 col-md-5 col-11"
            icon="/svg/icons/connect.svg"
            title="Comm Omnichannel"
            status=""
            shadow
          />
        </div>
      </div>
    </div>
  );
}

export default OtherProducts;
