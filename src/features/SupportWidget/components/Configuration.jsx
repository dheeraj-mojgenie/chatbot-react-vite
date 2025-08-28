/* eslint-disable function-paren-newline */
/* eslint-disable no-confusing-arrow */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable indent */
import React, { useState } from 'react';
import RadioCirclewidget from './RadioCircleWidget';
import Input from '../../ChatWidget/components/InputLabel';
import CheckboxTick from '../../../common/components/forms/CheckBoxTick';

function Configuration() {
  const [showWebsiteDomain, setShowWebsiteDomain] = useState(false);

  const [domainList, setDomainList] = useState([
    {
      id: 1,
      domainName: '',
      url: '',
    },
  ]);

  const handleDeleteValue = (idToDelete) => {
    setDomainList((prevArray) => prevArray.filter((element) => element.id !== idToDelete));
  };

  const handleChangeValue = (domain, newValue, type) => {
    if (type === 'domain-name') {
      setDomainList((prevArray) =>
        prevArray.map((element, index) =>
          index + 1 === domain?.id
            ? {
                id: domain?.id,
                domainName: newValue,
                url: domain?.url,
              }
            : element
        )
      );
    } else if (type === 'url') {
      setDomainList((prevArray) =>
        prevArray.map((element, index) =>
          index + 1 === domain?.id
            ? {
                id: domain?.id,
                domainName: domain?.domainName,
                url: newValue,
              }
            : element
        )
      );
    }
  };

  return (
    <div
      className="tab-pane fade"
      id="tab-configure-tab"
      role="tabpanel"
      aria-labelledby="configure-tab"
    >
      <div className="scroll-wrap scroll-custom p-1 pe-3">
        <div className="config ps-1">
          <div className="shadow-10 mt-5 p-4 rounded ">
            <div className="row gx-5">
              <h6 className="fs-14 fw-500">Widget Settings</h6>
              <div className="col-lg-6 col-sm-6">
                <div className=" gap-2 gap-lg-4 mt-3 ">
                  <div className="d-flex mb-3">
                    <h6 className="mb-0">Default widget state</h6>
                  </div>
                  <div className="d-flex gap-3">
                    <RadioCirclewidget id="Minimized" title="Minimized" name="Minimized" />

                    <RadioCirclewidget id="Popout" title="Popout" name="Minimized" />
                  </div>
                </div>
              </div>

              <div className="col-lg-6 col-sm-6">
                <div className="form-group">
                  <label className="text-primary mb-1 mt-4 mt-xl-0 mt-sm-0">Widget Time Zone</label>
                  <select className="form-control  form-select bg-white" id="time">
                    <option>UTC -8:00 / -7:00</option>
                    <option>UTC -6:00 / -7:00</option>
                    <option>UTC -5:00 / -7:00</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="shadow-10 mt-4 p-4 rounded pb-5">
            <div className=" gx-5">
              <div className="mb-4">
                <h6 className="fs-14 mt-2 fw-500">Website Domain</h6>
              </div>

              <CheckboxTick
                checkid="restrictMode"
                title="Enable Restricted mode"
                onChange={setShowWebsiteDomain}
              />

              <div className={`row multiple-domain  ${showWebsiteDomain ? '' : 'd-none'}`}>
                {domainList?.map((domain, index) => (
                  <div className="enable-domain" key={index}>
                    <div className="row gx-4  mutiple-domain">
                      <div className="col-lg-6 col-sm-6">
                        <Input
                          label="Domain name"
                          id={domain?.id}
                          placeholder="Mydomain"
                          type="textbox"
                          disabled=""
                          value={domain?.domainName}
                          onChange={(e) => {
                            handleChangeValue(domain, e.target.value, 'domain-name');
                          }}
                        />
                      </div>

                      <div className="col-lg-6 col-sm-6 d-flex align-items-center gap-4">
                        <Input
                          label="URL"
                          id="URL"
                          placeholder="https://mydomain.com"
                          type="textbox"
                          disabled=""
                          value={domain?.url}
                          onChange={(e) => {
                            handleChangeValue(domain, e.target.value, 'url');
                          }}
                        />

                        <div
                          className={`bg-ash-white p-1 mt-5 rounded ${index === 0 ? 'd-none' : ''}`}
                        >
                          <a
                            href="/#"
                            onClick={(e) => {
                              e.preventDefault();
                            }}
                          >
                            <div
                              role="button"
                              data-bs-toggle="tooltip"
                              data-bs-title="Delete"
                              data-bs-placement="top"
                              className="d-block delete"
                              onClick={() => {
                                handleDeleteValue(domain?.id);
                              }}
                            >
                              <img src="/assets/Trash-img.svg" alt="" />
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="mt-4">
                  <a
                    href="/#"
                    onClick={(e) => {
                      e.preventDefault();
                      setDomainList((prevArray) => [
                        ...prevArray,
                        {
                          id: domainList[domainList.length - 1].id + 1,
                          domainName: '',
                          url: '',
                        },
                      ]);
                    }}
                    className="add-domain"
                    type="button"
                  >
                    <img src="/assets/enable-domain.svg" alt="" /> Add Domain
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="shadow-10 mt-4 p-4 rounded">
            <div className="row gx-5">
              <div className="">
                <h6 className="fs-14 mt-2 mb-2 fw-500">Widget support</h6>
              </div>
              <div className="mt-4">
                <CheckboxTick checkid="" title="Enable for desktop" />
              </div>
              <div className="mt-4">
                <CheckboxTick checkid="" title="Enable for mobile" />
              </div>
            </div>
          </div>

          <div className="setting-buttons d-flex align-items-end mt-5 mb-5">
            <button
              type="button"
              className="firstNext next btn bg-black fw-medium fs-14px text-white px-4 py-12px"
              id="configuresave"
            >
              Save
            </button>
            <a
              href="/chat-support-channel-widget/new-widgets/"
              className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-4 py-12px ms-3"
            >
              Discard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Configuration;
