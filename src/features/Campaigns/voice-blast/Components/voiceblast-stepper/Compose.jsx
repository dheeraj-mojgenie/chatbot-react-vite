import React, { useState, useRef, useEffect } from 'react';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';
import CustomIVR from '../../../../CommVoiceAdmin/components/ivr/CustomIVR';
import SelectBoxWithSearch from '../common/SelectBoxWithSearch';
import UrlAudioPlayer from '../common/UrlAudioPlayer';

function Compose({
  formik,
  handleClick,
  handleBack,
  onCancel,
  setShowModal,
  setVoiceType,
  voiceLibraryList,
  setVoiceLibraryList,
  active,
  setActive,
  callflowList,
  voiceCategoriesList,
  voiceLibraryListAll,
}) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [categoriesSearchResult, setCategoriesSearchResult] = useState([]);
  const [ivrSelectedVoice, setIvrSelectedVoice] = useState({
    id: 'select',
    parentType: '',
    url: '',
    isVoicePlaying: false,
  });

  const audioRef = useRef(new Audio());

  const {
    composeContentType,
    composeText,
    composeCallflowId,
    composeCallflowName,
    composeIVRId,
    composeIVRName,
    composeEditIVRName,
    composeVoiceUrl,
  } = formik.values;

  useEffect(() => {
    if (active?.categoryName) {
      const matchingCategories = voiceCategoriesList?.data?.filter((category) => {
        const { name } = category.attributes;
        const match = active?.categoryName;
        return name?.toLowerCase().includes(match?.toLowerCase());
      });
      setCategoriesSearchResult(matchingCategories);
    } else {
      setCategoriesSearchResult(voiceCategoriesList?.data);
    }
  }, [active?.categoryName, voiceCategoriesList?.data]);

  const togglePlay = (id, parentType, url, isVoicePlaying) => {
    if (audioRef.current) {
      audioRef.current.src = url;
      setIvrSelectedVoice({
        id,
        parentType,
        url,
        isVoicePlaying,
      });
      audioRef.current.play();
    }
  };

  const onPause = (id, parentType, url, isVoicePlaying) => {
    audioRef.current.currentTime = 0;
    audioRef.current.pause();
    setIvrSelectedVoice({
      id,
      parentType,
      url,
      isVoicePlaying,
    });
  };

  const resetAudio = () => {
    audioRef.current.currentTime = 0;
    audioRef.current.pause();
    setIvrSelectedVoice({
      id: 'select',
      parentType: '',
      url: '',
      isVoicePlaying: false,
    });
  };

  useEffect(() => {
    setIsSubmitted(false);
  }, [composeContentType]);
  const composeVoiceUrlBorderStyle = {
    ...(isFormFieldValid(formik, 'composeVoiceUrl') || isSubmitted
      ? { border: '1px solid red' }
      : {}),
  };

  const getCountryNameById = (id, data) => {
    const foundCountry = data?.find(({ id: ListId }) => parseInt(ListId, 10) === parseInt(id, 10));
    return foundCountry?.attributes?.name || null;
  };

  useEffect(() => {
    formik.setFieldValue(
      'composeCallflowName',
      getCountryNameById(composeCallflowId, callflowList)
    );
  }, [composeCallflowId, callflowList]);

  useEffect(() => {
    formik.setFieldValue(
      'composeEditIVRName',
      getCountryNameById(composeIVRId, voiceLibraryListAll?.data)
    );
  }, [composeIVRId, voiceLibraryListAll?.data]);

  return (
    <div>
      <h4 className="fs-14px fw-bolder">Compose Campaign</h4>
      <p className="fs-13px">Configure campaign content message</p>
      <div className="bg-seashell rounded p-4">
        <h4 className="fs-13px fw-normal">Campaign Content</h4>
        <div>
          <form action="">
            <ul className="d-flex m-0 p-0 gap-md-5 compose-radio-outer gap-0 mb-3 mt-3">
              {[
                { id: 0, label: 'Text to Voice', value: 'text' },
                // { id: 1, label: 'Play call flow', value: 'call-flow' },
                { id: 2, label: 'Play IVR', value: 'audio' },
                { id: 3, label: 'URL', value: 'url' },
              ].map((option) => (
                <li className="d-flex align-items-center gap-2" key={option.id}>
                  <div className="">
                    <input
                      id={`${option.value}-radio`}
                      className="gs-radio"
                      name="compose-radio"
                      type="radio"
                      onClick={() => formik.setFieldValue('composeContentType', option.value)}
                      defaultChecked={option.value === composeContentType}
                    />
                    <label
                      htmlFor={`${option.value}-radio`}
                      className="radio-tick-label text-primary fs-13px fw-400"
                    >
                      {option.label}
                    </label>
                  </div>
                </li>
              ))}
            </ul>
          </form>
        </div>
        <div>
          {composeContentType === 'text' && (
            <div className="text-wrapper" style={{ maxWidth: '700px', width: '100%' }}>
              <label htmlFor="" className="fs-13px mb-2">
                Text
              </label>
              <textarea
                id="composeText"
                cols="5"
                rows="5"
                placeholder="Enter your text"
                className="p-3 rounded form-control bg-white"
                name="composeText"
                onChange={formik.handleChange}
                value={composeText}
                style={isFormFieldValid(formik, 'composeText') ? { border: '1px solid red' } : {}}
              />
              {getFormErrorMessage(formik, 'composeText')}
            </div>
          )}

          {composeContentType === 'call-flow' && (
            <div className="upload-wrapper" style={{ maxWidth: '700px', width: '100%' }}>
              <SelectBoxWithSearch
                options={callflowList}
                placeholderText="select call flow"
                isSearch
                searchTerm={() => {}}
                onChange={(item) => formik.setFieldValue('composeCallflowId', item?.id)}
                selected={composeCallflowName}
                selectedId={composeCallflowId}
                errorBorderColor={isFormFieldValid(formik, 'composeCallflowId')}
                errorMessage={getFormErrorMessage(formik, 'composeCallflowId')}
              />
            </div>
          )}

          {composeContentType === 'audio' && (
            <div className="upload-wrapper" style={{ maxWidth: '700px', width: '100%' }}>
              <label htmlFor="" className="fs-13px mb-2">
                Call flow
              </label>
              <div>
                <CustomIVR
                  categoriesList={categoriesSearchResult}
                  files={voiceLibraryList?.data}
                  name="composeIVRId"
                  type="Play IVR"
                  value={composeEditIVRName || composeIVRName}
                  onSelect={(data) => {
                    resetAudio();
                    formik.setFieldValue('composeIVRName', data?.name);
                    formik.setFieldValue('composeIVRId', parseInt(data?.id, 10));
                  }}
                  loading={voiceLibraryList?.isLoading || voiceCategoriesList?.isLoading}
                  active={active}
                  setActive={setActive}
                  isInvalid={isFormFieldValid(formik, 'composeIVRId')}
                  selectedVoice={ivrSelectedVoice}
                  setVoiceLibraryList={setVoiceLibraryList}
                  togglePlay={togglePlay}
                  onPause={onPause}
                  setShowModal={() => {
                    formik.setFieldValue('composeAddNewVoice', true);
                    setShowModal({ isVisible: true, type: 'add-voice-type' });
                    setVoiceType({ isVisible: true, type: 'text-voice' });
                  }}
                  setLoading={() => {}}
                />
                {getFormErrorMessage(formik, 'composeIVRId')}
                <audio ref={audioRef} controls style={{ display: 'none' }}>
                  <track kind="captions" />
                  <source src={ivrSelectedVoice?.url} type="audio/ogg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            </div>
          )}

          {composeContentType === 'url' && (
            <div className="upload-wrapper" style={{ maxWidth: '700px', width: '100%' }}>
              <label htmlFor="" className="fs-13px mb-2">
                Type voice file URL
              </label>
              <textarea
                name="composeVoiceUrl"
                cols="30"
                rows="4"
                placeholder="https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3"
                className="form-control bg-white p-3"
                value={composeVoiceUrl}
                onChange={(e) => {
                  formik.handleChange(e);
                }}
                style={composeVoiceUrlBorderStyle}
                maxLength="500"
              />
              {getFormErrorMessage(formik, 'composeVoiceUrl')}
              <UrlAudioPlayer
                url={composeVoiceUrl}
                status={setIsSubmitted}
                isError={formik?.errors?.composeVoiceUrl}
              />
            </div>
          )}
        </div>
      </div>
      <div className="d-flex align-items-center gap-2 mt-4">
        <button
          type="button"
          className="btn bg-black fw-medium fs-14px text-white px-3 py-12px "
          onClick={handleClick}
          disabled={isSubmitted}
        >
          Next
        </button>
        <button
          type="button"
          className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
          onClick={handleBack}
        >
          Back
        </button>
        <button
          type="button"
          className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Compose;
