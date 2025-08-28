/* eslint-disable no-confusing-arrow */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable function-paren-newline */
/* eslint-disable arrow-body-style */
import React, { useEffect, useRef, useState } from 'react';
import Stepper from 'react-stepper-horizontal';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router-dom';
import {
  getFormErrorMessage,
  handleKeyPressForNumber,
  isFormFieldValid,
} from '../../../common/helpers/utils';
import Input from '../../../common/components/forms/Input';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import TextArea from '../../../common/components/forms/TextArea';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import SelectBoxNew from './SelectBoxNew';

function SelectedItems({
  id,
  name,
  state = true,
  removeSelection,
  selectPrioritys,
  options,
  activePriority,
  activedAllPriority,
}) {
  const handleSelectedPrioritys = (e) => {
    const data = {
      id: parseInt(id, 10),
      attributes: { name },
      priority: e,
      type: 'telephony_vendor_local_switches',
    };
    selectPrioritys(data);
  };
  return (
    <div
      className={`rounded-3 d-flex gap-2 py-1 px-2 align-items-center ${
        state === false ? 'd-none' : ''
      }`}
      id={id}
      style={{ backgroundColor: '#E9F1FE' }}
    >
      <div>
        <p className="fs-13px m-0">{name}</p>
      </div>
      <div
        className="d-flex align-items-center gap-2 rounded-3 py-1 px-2"
        style={{ border: '1px solid #B6CEF3' }}
      >
        <p className="fs-13px m-0">Priority</p>
        <div style={{ width: '50px' }}>
          <SelectBoxNew
            selected={activePriority}
            disableIds={activedAllPriority}
            options={options}
            onSelect={(e) => {
              handleSelectedPrioritys(e);
            }}
          />
        </div>
      </div>
      <div
        className="cursor-pointer text-end"
        style={{ width: '15px' }}
        onClick={() => removeSelection(id)}
      >
        <img
          src="/assets/close-alert.svg"
          style={{
            filter:
              'brightness(0) saturate(100%) invert(0%) sepia(2%) saturate(0%) hue-rotate(253deg) brightness(103%) contrast(100%)',
          }}
          alt=""
        />
      </div>
    </div>
  );
}

function LotDetails({
  formik,
  unpaginatedBatches = [],
  unpaginatedLocalSwitches = [],
  unpaginatedNumberPlans = [],
  isBatchId,
}) {
  const priorityOptions = ['1', '2', '3', '4', '5'];
  const params = useParams();
  const selectboxRef = useRef(null);
  const [searchKey, setSearchKey] = useState('');
  const [isAllSwitchSelected, setIsAllSwitchSelected] = useState(false);
  const [searchResult, setSearchResult] = useState([]);
  const [activePrioritys, setActivePrioritys] = useState([]);

  const handleSelectedPrioritys = (priority) => {
    const updatedLocalSwitch = formik.values.localSwitch?.map((item) =>
      item.id === priority.id ? { ...item, priority: priority.priority } : item
    );
    formik.setFieldValue('localSwitch', updatedLocalSwitch);
  };

  const handleLocalSwitchAllSelection = () => {
    const allSelected = unpaginatedLocalSwitches.every((sw) =>
      formik.values.localSwitch.some((item) => parseInt(item.id, 10) === parseInt(sw.id, 10))
    );

    let updatedSwitches;
    if (allSelected) {
      updatedSwitches = [];
    } else {
      updatedSwitches = unpaginatedLocalSwitches.map((sw, index) => ({
        ...sw,
        priority: index + 1,
      }));
    }
    formik.setFieldValue('localSwitch', updatedSwitches);
  };

  const handleToggleLocalSwitchSelection = (switchItem) => {
    const isSelected = formik.values?.localSwitch?.some(
      (item) => parseInt(item.id, 10) === parseInt(switchItem.id, 10)
    );
    let updatedSwitches;
    if (isSelected) {
      updatedSwitches = formik.values?.localSwitch?.filter(
        (item) => parseInt(item.id, 10) !== parseInt(switchItem.id, 10)
      );
    } else {
      const initialPriority = formik.values?.localSwitch?.length;
      const newPriority = {
        ...switchItem,
        priority: initialPriority + 1,
      };
      updatedSwitches = [...formik.values.localSwitch, newPriority];
    }
    formik.setFieldValue('localSwitch', updatedSwitches);
  };

  const handleRemoveLocalSwitchSelection = (id) => {
    const updatedSwitches = formik.values?.localSwitch?.filter(
      (switchItem) => parseInt(switchItem.id, 10) !== parseInt(id, 10)
    );
    formik.setFieldValue('localSwitch', updatedSwitches);
  };

  useEffect(() => {
    if (formik.values.localSwitch) {
      const priorityArray = formik.values.localSwitch.map((item) => String(item.priority));
      setActivePrioritys(priorityArray);
    }
  }, [formik.values.localSwitch]);

  useEffect(() => {
    if (isAllSwitchSelected) {
      const updatedSwitches = unpaginatedLocalSwitches.map((sw, index) => ({
        ...sw,
        priority: index + 1,
      }));
      formik.setFieldValue('localSwitch', updatedSwitches || []);
    }
  }, [isAllSwitchSelected]);

  useEffect(() => {
    if (params?.id) {
      formik.setFieldValue('batchId', parseInt(params?.id, 10));
    }
  }, [params?.id]);

  useEffect(() => {
    if (params?.type === 'edit') {
      setIsAllSwitchSelected(
        formik.values.localSwitch?.length === unpaginatedLocalSwitches?.length
      );
    }
  }, [params?.type]);

  useEffect(() => {
    if (searchKey) {
      const result = unpaginatedNumberPlans.filter((plan) => {
        return plan?.attributes?.name?.toLowerCase().includes(searchKey?.toLowerCase());
      });
      setSearchResult(result);
    } else {
      setSearchResult([]);
    }
  }, [searchKey, unpaginatedNumberPlans]);

  useEffect(() => {
    if (
      unpaginatedLocalSwitches?.length > 0 &&
      formik.values.localSwitch?.length !== unpaginatedLocalSwitches?.length
    ) {
      setIsAllSwitchSelected(false);
    }
    if (
      unpaginatedLocalSwitches?.length > 0 &&
      formik.values.localSwitch?.length === unpaginatedLocalSwitches?.length
    ) {
      setIsAllSwitchSelected(true);
    }
  }, [formik.values.localSwitch.length]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef?.current && !selectboxRef?.current.contains(event?.target)) {
        // setIsDropDownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef]);

  const activeColor = {
    background: '#ebefff',
    color: '#645df6',
    borderRadius: '6px',
  };

  return (
    <>
      <div className="row gx-5">
        <div className="col-lg-12 col-sm-12 mt-3">
          <Input
            label="Lot Name"
            id="lotName"
            placeholder="-Enter Lot Name-"
            type="text"
            name="lotName"
            onChange={formik.handleChange}
            value={formik?.values?.lotName}
            style={isFormFieldValid(formik, 'lotName') ? { border: '1px solid red' } : {}}
          />
          {getFormErrorMessage(formik, 'lotName')}
        </div>
      </div>

      <div className="row gx-5">
        <div className="col-lg-6 mt-3">
          <div className="d-flex flex-column w-100">
            <p className="mb-0 text-primary  fs-13px mb-1">Attach Batch</p>
            <div className="dropdown-center">
              <button
                className={`form-control w-100 form-select text-start ${
                  isBatchId ? 'form-select' : 'bg-white'
                }`}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={isFormFieldValid(formik, 'batchId') ? { border: '1px solid red' } : {}}
                disabled={isBatchId}
              >
                <div className="d-flex gap-2">
                  <p className="p-1 mb-0">
                    {(formik?.values?.batch && formik?.values?.batch) || '-Select batch-'}
                  </p>
                </div>
              </button>
              {getFormErrorMessage(formik, 'batchId')}
              <ul
                className="dropdown-menu w-100 shadow-6 pb-2 p-3"
                style={{ height: 'max-content', maxHeight: '267px', overflowY: 'auto' }}
              >
                <div className="d-flex justify-content-between gap-3">
                  <div className="w-100">
                    <SearchWithBorder
                      placeholderText="Search batch"
                      onChange={(e) => {
                        setSearchKey(e.target.value);
                      }}
                      searchTerm={searchKey}
                      clearBtn={() => {
                        setSearchKey('');
                      }}
                    />
                  </div>
                  <div className="d-flex align-items-end">
                    <a
                      href="/comm-telephony/vendor-did-plan/"
                      role="button"
                      className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
                    >
                      <img src="/assets/plus-icon.svg" alt="" />
                    </a>
                  </div>
                </div>

                <div className="scroll-custom scroll-custom-flow">
                  {(searchKey ? searchResult : unpaginatedBatches)?.map((batch, index) => (
                    <li
                      className="mt-2"
                      key={index}
                      style={
                        parseInt(batch?.id, 10) === parseInt(formik?.values?.batchId, 10)
                          ? activeColor
                          : {}
                      }
                    >
                      <a
                        href="/#"
                        className="dropdown-item py-2 px-4"
                        onClick={(e) => {
                          e.preventDefault();
                          formik.setFieldValue('batchId', parseInt(batch?.id, 10));
                          formik.setFieldValue('batch', batch?.attributes?.name);
                        }}
                      >
                        {batch?.attributes?.name}
                      </a>
                    </li>
                  ))}
                  {unpaginatedBatches?.length === 0 && searchResult?.length === 0 && (
                    <NoMatchingRecords />
                  )}
                </div>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-lg-6 mt-3">
          <div className="d-flex flex-column w-100">
            <p className="mb-0 text-primary  fs-13px mb-1">DID/TF Plan</p>
            <div className="dropdown-center">
              <button
                className="form-control w-100 form-select text-start bg-white"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={isFormFieldValid(formik, 'plan') ? { border: '1px solid red' } : {}}
              >
                <div className="d-flex gap-2">
                  <p className="p-1 mb-0">
                    {' '}
                    {(formik?.values?.plan && formik?.values?.plan) || '-Select plan-'}
                  </p>
                </div>
              </button>
              {getFormErrorMessage(formik, 'plan')}
              <ul
                className="dropdown-menu w-100 shadow-6 pb-2 p-3"
                style={{ height: 'max-content', maxHeight: '267px', overflowY: 'auto' }}
              >
                <div className="d-flex justify-content-between gap-3">
                  <div className="w-100">
                    <SearchWithBorder
                      placeholderText="Search plan"
                      onChange={(e) => {
                        setSearchKey(e.target.value);
                      }}
                      searchTerm={searchKey}
                      clearBtn={() => {
                        setSearchKey('');
                      }}
                    />
                  </div>
                  <div className="d-flex align-items-end">
                    <a
                      href="/comm-telephony/vendor-did-plan/"
                      role="button"
                      className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
                    >
                      <img src="/assets/plus-icon.svg" alt="" />
                    </a>
                  </div>
                </div>

                <div className="scroll-custom scroll-custom-flow">
                  {/* <li className="mt-2">
                    <a href="#" className="dropdown-item py-2 px-4">
                      DID-Vodafone
                    </a>
                  </li>
                  <li>
                    <a href="#" className="dropdown-item py-2 px-4">
                      DID-Bharti
                    </a>
                  </li>
                  <li>
                    <a href="#" className="dropdown-item py-2 px-4">
                      DID-Reliance
                    </a>
                  </li>
                  <li>
                    <a href="#" className="dropdown-item py-2 px-4">
                      DID-Vodafone
                    </a>
                  </li> */}
                  {(searchKey ? searchResult : unpaginatedNumberPlans)?.map((plan, index) => (
                    <li
                      className="mt-2"
                      key={index}
                      style={
                        parseInt(plan?.id, 10) === parseInt(formik?.values?.planId, 10)
                          ? activeColor
                          : {}
                      }
                    >
                      <a
                        href="/#"
                        className="dropdown-item py-2 px-4"
                        onClick={(e) => {
                          e.preventDefault();
                          formik.setFieldValue('planId', parseInt(plan?.id, 10));
                          formik.setFieldValue('plan', plan?.attributes?.name);
                        }}
                      >
                        {plan?.attributes?.name}
                      </a>
                    </li>
                  ))}
                  {unpaginatedNumberPlans?.length === 0 && searchResult?.length === 0 && (
                    <NoMatchingRecords />
                  )}
                </div>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="d-flex flex-column mt-3">
            <div className="d-flex gap-2 align-items-center">
              <p className="mb-0 text-primary fs-13px mb-1">Local Switch</p>
              <p className="mb-1 text-secondary fw-normal">(optional)</p>
            </div>
            <div className="dropdown-center">
              <button
                className="form-control w-100 form-select text-start bg-white"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                style={{ minHeight: '38px' }}
              >
                <div className="d-flex gap-2">
                  {formik.values?.localSwitch?.length === 0 && (
                    <p className="m-0 p-1">-Select Switch-</p>
                  )}
                  {formik.values?.localSwitch?.map((sw, index) => (
                    <p key={index} className="m-0 p-1">
                      {sw?.attributes?.name},
                    </p>
                  ))}
                </div>
              </button>

              <ul className="dropdown-menu w-100 shadow-6 pb-2 p-2">
                <div className="scroll-custom scroll-custom-dropdown">
                  <li>
                    <a
                      href="#/"
                      className="dropdown-item-outside py-2 px-2 d-flex"
                      onClick={handleLocalSwitchAllSelection}
                    >
                      <div className="check-box">
                        <input
                          type="checkbox"
                          checked={unpaginatedLocalSwitches.every((sw) =>
                            formik.values?.localSwitch?.some((item) => item.id === sw.id)
                          )}
                          readOnly
                        />
                        <label className="text-primary mb-0">Select All</label>
                      </div>
                    </a>
                  </li>
                  {unpaginatedLocalSwitches.map((sw, index) => (
                    <li key={index}>
                      <a
                        href="#/"
                        className="dropdown-item-outside py-2 px-2 d-flex"
                        onClick={() => handleToggleLocalSwitchSelection(sw)}
                      >
                        <div className="check-box">
                          <input
                            type="checkbox"
                            checked={formik.values?.localSwitch?.some((item) => item.id === sw.id)}
                            readOnly
                          />
                          <label className="text-primary mb-0">{sw?.attributes?.name}</label>
                        </div>
                      </a>
                    </li>
                  ))}
                </div>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-12 mt-2">
          <div className="flex-wrap d-flex gap-3">
            {formik.values?.localSwitch?.map((sw) => (
              <SelectedItems
                key={sw.id}
                id={sw.id}
                name={sw?.attributes?.name}
                removeSelection={handleRemoveLocalSwitchSelection}
                selectPrioritys={handleSelectedPrioritys}
                options={priorityOptions}
                activePriority={sw?.priority}
                activedAllPriority={activePrioritys}
              />
            ))}
          </div>
        </div>

        <div className="col-lg-12">
          <div className="w-100 mb-3">
            <TextArea
              label="Lot Description"
              placeholder="Enter description"
              rowCount="4"
              className="lot-textarea"
              name="description"
              onChange={formik.handleChange}
              value={formik?.values?.description}
              style={isFormFieldValid(formik, 'description') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'description')}
          </div>
        </div>

        <div className="col-lg-6">
          <div>
            <div className="d-flex gap-2 align-items-center mt-2">
              <div className="d-flex align-items-center flex-row-reverse justify-content-between flex-wrap">
                <p className="mb-0 text-primary">Enable</p>
              </div>
              <div className="d-flex align-items-center flex-row-reverse justify-content-between flex-wrap">
                <label className="switch">
                  <input
                    type="checkbox"
                    id="activeId"
                    checked={formik?.values?.enable}
                    onChange={() => {}}
                  />
                  <span
                    className="slider round"
                    onClick={() => {
                      formik.setFieldValue('enable', !formik?.values?.enable);
                    }}
                  />
                </label>
                <span className="fw-normal text-primary check-title" />
              </div>
              <span className="fw-normal text-primary check-title" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ChannelsMRC({ formik }) {
  return (
    <div className="rounded bg-light-blue2 p-4 mt-3">
      <p className="mb-0 fw-medium">MRC Details</p>
      <div className="row mt-3">
        <div className="col-12 col-md-4">
          <label htmlFor="inputMrc" className="col-form-label">
            No. of Channels
          </label>
          <input
            type="text"
            placeholder="Enter No. of Channels"
            className="form-control bg-white"
            id="inputMrc"
            name="numberOfChannels"
            onChange={formik.handleChange}
            value={formik?.values?.numberOfChannels}
            style={isFormFieldValid(formik, 'numberOfChannels') ? { border: '1px solid red' } : {}}
            onKeyPress={handleKeyPressForNumber}
          />
          {getFormErrorMessage(formik, 'numberOfChannels')}
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="inputMrcInc" className=" col-form-label">
            MRC
          </label>
          <input
            type="text"
            placeholder="MRC"
            className="form-control bg-white"
            id="inputMrcInc"
            name="mrc"
            onChange={formik.handleChange}
            value={formik?.values?.mrc}
            style={isFormFieldValid(formik, 'mrc') ? { border: '1px solid red' } : {}}
            onKeyPress={handleKeyPressForNumber}
          />
          {getFormErrorMessage(formik, 'mrc')}
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="inputMrcInc" className="col-form-label">
            MRC (Inc)
          </label>
          <input
            type="text"
            placeholder="Enter MRC (Inc)"
            className="form-control bg-white"
            id="inputMrcInc"
            name="mrcInc"
            onChange={formik.handleChange}
            value={formik?.values?.mrcInc}
            style={isFormFieldValid(formik, 'mrcInc') ? { border: '1px solid red' } : {}}
            onKeyPress={handleKeyPressForNumber}
          />
          {getFormErrorMessage(formik, 'mrcInc')}
        </div>
      </div>
      <div className="col-lg-6 mt-3">
        <label className="text-primary mb-2">Description</label>
        <textarea
          rows="4"
          className="form-control bg-white"
          name="mRCDescription"
          onChange={formik.handleChange}
          value={formik?.values?.mRCDescription}
          style={isFormFieldValid(formik, 'mRCDescription') ? { border: '1px solid red' } : {}}
        />
        {getFormErrorMessage(formik, 'mRCDescription')}
      </div>
    </div>
  );
}

function CustomStepper({ steps, activeStep }) {
  return (
    <Stepper
      steps={steps}
      activeStep={activeStep}
      activeColor="#645DF6"
      defaultColor="#8190B7"
      completeColor="#8190B7"
      activeTitleColor="#645DF6"
      completeTitleColor="#8190B7"
      defaultTitleColor="#8190B7"
      circleFontColor="#fff"
      completeBarColor="#645DF6"
    />
  );
}

function StepperApp({
  unpaginatedBatches = [],
  unpaginatedLocalSwitches = [],
  formik,
  activeStep,
  setActiveStep,
  dataSubmitting,
  unpaginatedNumberPlans,
  isBatchId,
}) {
  const navigate = useNavigate();

  const steps = [{ title: 'Lot Details' }, { title: 'MRC Details' }];

  function getSectionComponent() {
    switch (activeStep) {
      case 0:
        return (
          <LotDetails
            formik={formik}
            unpaginatedBatches={unpaginatedBatches}
            unpaginatedLocalSwitches={unpaginatedLocalSwitches}
            unpaginatedNumberPlans={unpaginatedNumberPlans}
            isBatchId={isBatchId}
          />
        );
      case 1:
        return <ChannelsMRC formik={formik} />;
      default:
        return null;
    }
  }

  return (
    <div className="custom-stepper">
      <CustomStepper steps={steps} activeStep={activeStep} />
      <div className="stepper-wrap pt-0 pt-md-2">
        {getSectionComponent()}
        <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-4">
          {activeStep !== 0 && (
            <div className="d-flex align-items-center gap-3 ">
              <a
                // type="button"
                href="#/"
                className="btn lot-btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px rounded "
                id="addLotButton"
                onClick={() => {
                  formik.setFieldValue('addLotFill', true);
                  formik.handleSubmit();
                }}
                disabled={dataSubmitting}
              >
                {dataSubmitting ? 'Adding...' : 'Add Lot'}
              </a>
              <button
                type="button"
                className="blue-btn lot-btn d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-blue-active px-3 py-12px"
                onClick={() => {
                  setActiveStep(activeStep - 1);
                }}
              >
                Back
              </button>
              <a
                href="/comm-telephony/vendor-lot"
                className="btn lot-btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px rounded "
                onClick={(e) => {
                  e.preventDefault();
                  navigate(-1);
                }}
              >
                Cancel
              </a>
            </div>
          )}
          {activeStep !== steps.length - 1 && (
            <div className="d-flex gap-3">
              <button
                type="button"
                className="btn lot-btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px rounded"
                onClick={() => {
                  formik.handleSubmit();
                }}
              >
                Continue
              </button>
              <a
                href="#/"
                className="d-flex lot-btn align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(-1);
                }}
              >
                Cancel
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StepperApp;
