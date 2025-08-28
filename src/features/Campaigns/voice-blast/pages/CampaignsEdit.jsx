/* eslint-disable indent */
/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import copy from 'copy-to-clipboard';
import normalize from 'json-api-normalizer';
import Layout from '../../../../common/layout';
import MomentaryFileUpload from '../../../../common/api-collection/Common/MomentaryFileUpload';
import VoiceblastStepper from '../Components/voiceblast-stepper/VoiceblastStepper';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import { PreViewModal } from '../Components/CamaignModals';
import AddVoiceModals from '../Components/AddVoiceModals';
import {
  ListcampaignDetails,
  TelephonyCampaignsUpdate,
  TelephonyContactList,
  TelephonyAgentsList,
  TelephonyDepartmentsList,
  VendorApilibraryListAll,
  VendorCallFlowList,
  VendorNumberPlanRecords,
  VendorVoiceCategoryList,
  VendorVoiceLibraryList,
  VendorVoiceLibraryListAll,
  VendorVoiceLibraryAddRecordVoice,
  VendorVoiceLibraryAddUploadVoice,
  VendorVoiceLibraryAddUrlVoice,
} from '../../../../common/api-collection/Telephony/Campaign';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';

function CampaignsEdit() {
  const [show, setShow] = useState({ isVisible: true, type: 'voice-blast', page: '' });
  const [showModal, setShowModal] = useState({ isVisible: true, type: 'voice-Modal' });
  const [loading, setLoading] = useState({ isLoading: false, type: '' });
  const [voiceType, setVoiceType] = useState({ isVisible: false, type: 'text-voice' });
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [callflowList, setCallflowList] = useState([]);
  const [didNumberList, setDidNumberList] = useState([]);
  const [campainList, setCampainList] = useState([]);
  const [departmentsList, setDepartmentsList] = useState([]);
  const [agentsList, setAgentsList] = useState([]);
  const [formikFormErrors, setFormikFormErrors] = useState({});

  const [voiceCategoriesList, setVoiceCategoriesList] = useState({
    data: [],
    isLoading: false,
  });
  const [campainContactList, setCampainContactList] = useState({
    data: [],
    isLoading: false,
  });
  const [voiceLibraryList, setVoiceLibraryList] = useState({
    data: [],
    isLoading: false,
  });
  const [voiceLibraryListAll, setVoiceLibraryListAll] = useState({
    data: [],
    isLoading: false,
  });
  const [active, setActive] = useState({
    state: false,
    type: '',
    categoryName: '',
    categoryId: '',
    fileName: '',
  });

  const navigate = useNavigate();
  const { type, id } = useParams();

  const handleErrorMessages = (error) => {
    setLoading({ isLoading: false, type: voiceType?.type });
    if (error?.response) {
      if (error?.response?.status === 500) {
        setToastAction({
          isVisible: true,
          message: 'Something went wrong.',
          type: 'failed',
        });
      } else if (error?.response?.status === 413) {
        setToastAction({
          isVisible: true,
          message: error?.response?.data?.message || 'Request Entity Too Large',
          type: 'failed',
        });
      } else {
        setToastAction({
          isVisible: true,
          message: error?.response?.data?.message || 'An unexpected error occurred',
          type: 'failed',
        });
      }
    } else {
      setToastAction({
        isVisible: true,
        message: 'An unexpected error occurred',
        type: 'failed',
      });
    }
  };
  const handleAddUrlVoice = (formik) => {
    const { urlFile, voiceFileName, voiceDescription, selectCategoryId } = formik.values;
    const data = {
      type: 'telephony_vendor_voice_libraries',
      attributes: {
        name: voiceFileName,
        category_id: parseInt(selectCategoryId, 10),
        source: 'url',
        language: 'english',
        description: voiceDescription,
        url: urlFile,
        type: 'voice',
      },
    };
    VendorVoiceLibraryAddUrlVoice(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          message: 'Url Add successfully',
          type: 'success',
        });
        setRefresh(!refresh);
      })
      ?.catch((error) => {
        handleErrorMessages(error);
      })
      ?.finally(() => {
        setLoading({ isLoading: false, type: '' });
        setShowModal({ isVisible: false, type: 'voice-Modal' });
        formik.setFieldValue('composeAddNewVoice', false);
      });
  };
  const handleAddUploadVoice = (formik) => {
    const { momentaryStorageName, voiceFileName, voiceDescription, selectCategoryId } =
      formik.values;

    const data = {
      type: 'telephony_vendor_voice_libraries',
      attributes: {
        name: voiceFileName,
        category_id: parseInt(selectCategoryId, 10),
        source: 'upload',
        language: 'english',
        description: voiceDescription,
        voice_file: momentaryStorageName,
        type: 'voice',
      },
    };
    VendorVoiceLibraryAddUploadVoice(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          message: 'Transaction added successfully',
          type: 'success',
        });
        setRefresh(!refresh);
      })
      ?.catch((error) => {
        handleErrorMessages(error);
      })
      .finally(() => {
        setLoading({ isLoading: false, type: '' });
        setShowModal({ isVisible: false, type: 'voice-Modal' });
        formik.setFieldValue('composeAddNewVoice', false);
      });
  };
  const handleAddRecordVoice = (formik) => {
    const { recordFile, voiceFileName, voiceDescription } = formik.values;
    const audioBlob = recordFile?.data;
    const audioFile = new File([audioBlob], 'voice_file.wav', { type: 'audio/wav' });
    const formData = new FormData();
    formData.append('upload_file', audioFile);
    MomentaryFileUpload(formData)
      .then((response) => {
        if (response?.data?.data?.attributes?.storage_name) {
          const data = {
            type: 'telephony_vendor_voice_libraries',
            attributes: {
              name: voiceFileName,
              category_id: '',
              source: 'record',
              language: 'english',
              description: voiceDescription,
              voice_file: response?.data?.data?.attributes?.storage_name,
              type: 'voice',
            },
          };
          VendorVoiceLibraryAddRecordVoice(data)
            .then(() => {
              setToastAction({
                isVisible: true,
                message: 'Transaction added successfully',
                type: 'success',
              });
              setRefresh(!refresh);
            })
            .catch((createError) => {
              alert('Error creating voice library:', createError);
              handleErrorMessages(createError);
            });
        } else {
          handleErrorMessages('Unexpected response format');
        }
      })
      ?.catch((error) => {
        handleErrorMessages(error);
      })
      .finally(() => {
        setLoading({ isLoading: false, type: '' });
        setShowModal({ isVisible: false, type: 'voice-Modal' });
        formik.setFieldValue('composeAddNewVoice', false);
      });
  };
  const downloadAudio = (data) => {
    fetch(data)
      .then((response) => response.blob())
      .then((blob) => {
        const url1 = window?.URL?.createObjectURL(new Blob([blob]));
        const link = document?.createElement('a');
        link.href = url1;
        link?.setAttribute('download', 'Kalimba.mp3');
        document?.body?.appendChild(link);
        link.click();
        document?.body?.removeChild(link);
      })
      .catch(() => {});
  };
  const copyToClipboard = (data) => {
    copy(data);
    setToastAction({
      isVisible: true,
      message: 'coping successfully',
      type: 'success',
    });
  };

  // -------------------------------------------------------------

  useEffect(() => {
    VendorCallFlowList()
      .then((response) => {
        setCallflowList(response?.data);
      })
      .catch(() => {
        setCallflowList([]);
      });
  }, []);

  useEffect(() => {
    setVoiceLibraryListAll({ data: [], isLoading: true });
    VendorVoiceLibraryListAll()
      .then((response) => {
        setVoiceLibraryListAll({
          data: response?.data,
          isLoading: false,
        });
      })
      .catch(() => {
        setVoiceLibraryListAll({
          data: [],
          isLoading: false,
        });
      });
  }, []);

  useEffect(() => {
    VendorNumberPlanRecords()
      .then((response) => {
        setDidNumberList(response?.data);
      })
      .catch(() => {
        setDidNumberList([]);
      });
  }, []);

  useEffect(() => {
    VendorApilibraryListAll()
      .then((response) => {
        setCampainList(response?.data);
      })
      .catch(() => {
        setCampainList([]);
      });
  }, []);

  useEffect(() => {
    TelephonyDepartmentsList()
      .then((response) => {
        setDepartmentsList(response?.data);
      })
      .catch(() => {
        setDepartmentsList([]);
      });
  }, []);

  useEffect(() => {
    TelephonyAgentsList()
      .then((response) => {
        setAgentsList(response?.data);
      })
      .catch(() => {
        setAgentsList([]);
      });
  }, []);

  useEffect(() => {
    setCampainContactList({ data: [], isLoading: true });
    TelephonyContactList()
      .then((response) => {
        setCampainContactList({ data: response?.data, isLoading: false });
      })
      .catch(() => {
        setCampainContactList({ data: [], isLoading: false });
      });
  }, []);

  useEffect(() => {
    setVoiceCategoriesList({ data: [], isLoading: true });
    VendorVoiceCategoryList(active?.categoryName)
      .then((response) => {
        setVoiceCategoriesList({
          data: response?.data,
          isLoading: false,
        });
      })
      .catch(() => {
        setVoiceCategoriesList({
          data: [],
          isLoading: false,
        });
      });
  }, [active?.categoryName, refresh]);

  useEffect(() => {
    if (active?.categoryId) {
      setVoiceLibraryList({ data: [], isLoading: true });
      VendorVoiceLibraryList(active?.fileName, active?.categoryId)
        .then((response) => {
          setVoiceLibraryList({
            data: response?.data,
            isLoading: false,
          });
        })
        .catch(() => {
          setVoiceLibraryList({
            data: [],
            isLoading: false,
          });
        });
    }
  }, [active?.categoryId, active?.fileName]);

  const handleCampaignUpdate = (formik) => {
    setLoading({ isLoading: true, type: 'update-campgain' });
    const {
      getStartedName,
      getStartedNature,
      composeContentType,
      composeText,
      composeCallflowId,
      composeIVRId,
      composeVoiceUrl,
      configCallRouting,
      configStartByGroupId,
      configStartByAgentId,
      configCampaignStartOn,
      configCampaignEndBy,
      configEnableRetry,
      configRetryStatus,
      configRetryLimit,
      configRetryInterval,
      configRetryMethod,
      configCampaignStatusKey,
      configCallStatusKey,
      recipientsContactList,
      configDIDNumberIds,
      recipientsUploadFile,
      uploadCsvListName,
    } = formik.values;

    const data = {
      type: 'telephony_campaign',
      id: parseInt(id, 10),
      attributes: {
        name: getStartedName,
        nature: getStartedNature,
        content_type: composeContentType,
        text: composeContentType === 'text' ? composeText : null,
        call_flow_id: composeContentType === 'call-flow' ? composeCallflowId : null,
        audio_file: composeContentType === 'audio' ? composeIVRId : null,
        url: composeContentType === 'url' ? composeVoiceUrl : null,
        routing_strategy: configCallRouting,
        starts_at: configCampaignStartOn,
        ends_at: configCampaignEndBy,
        start_by_group_id: configStartByGroupId || null,
        start_by_agent_id: configStartByAgentId || null,
        is_retry_enabled: configEnableRetry,
        retry_reason_code: configEnableRetry ? configRetryStatus : null,
        retry_limit: configEnableRetry ? configRetryLimit : null,
        retry_interval: configEnableRetry ? configRetryInterval : null,
        retry_strategy: configEnableRetry ? configRetryMethod : null,
        campaign_status_api_id: parseInt(configCampaignStatusKey, 10),
        call_status_api_id: parseInt(configCallStatusKey, 10),
        record_id: null,
        is_call_record_enabled: false,
        contact_list_name: uploadCsvListName,
        recording_channel: 'customer_side',
        ...(recipientsUploadFile && {
          contacts: {
            data: recipientsUploadFile,
          },
        }),
      },
      relationships: {
        did_numbers: {
          data: configDIDNumberIds || null,
        },
        contact_lists: {
          data: recipientsContactList || null,
        },
      },
    };

    TelephonyCampaignsUpdate(data)
      .then(() => {
        setShowModal({ isVisible: true, type: 'pre-view-modal' });
      })
      ?.catch((error) => {
        handleErrorMessages(error);
      })
      ?.finally(() => {
        setLoading({ isLoading: false, type: '' });
        formik.setFieldValue('campaignIsReady', false);
      });
  };

  // -------------------------------------------------------------

  const validateURL = (url) => {
    const urlPattern = /^(http(s)?:\/\/)?(www\.)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/;
    if (!urlPattern?.test(url)) {
      return { isValid: false, error: 'invalid url format' };
    }
    return { isValid: true, error: null };
  };
  const renderUrlError = (errorMessage) => (
    <div
      className="alert alert-danger w-100 d-flex gap-2"
      style={{
        color: '#c60000',
        borderRadius: '5px',
      }}
    >
      <img src="/assets/red-close.svg" alt="" /> {errorMessage}
    </div>
  );
  function isUrlPlayable(url) {
    const audioFileExtensions = /\.(mp3|wav|ogg|aac|wma)$/i;
    return audioFileExtensions?.test(url);
  }
  const validate = (data) => {
    const errors = {};
    const checkError = {};
    if (
      voiceType?.type === 'text-voice' &&
      voiceType?.isVisible === true &&
      data.composeAddNewVoice
    ) {
      if (!data?.textDescription.trim()) {
        errors.textDescription = 'voice description is required';
      }
    }
    if (
      voiceType?.type === 'text-voice-convert' &&
      voiceType?.isVisible === true &&
      data.composeAddNewVoice
    ) {
      if (!data?.voiceFileName?.trim()) {
        errors.voiceFileName = 'Voice file name is required';
      }
      if (!data?.voiceDescription?.trim()) {
        errors.voiceDescription = 'Voice description is required';
      }
    }
    if (
      voiceType?.type === 'url-voice' &&
      voiceType?.isVisible === true &&
      data?.composeAddNewVoice
    ) {
      const validationResult = validateURL(data?.urlFile);
      if (!data?.urlFile) {
        errors.urlFile = 'Voice url is required';
      } else if (validationResult?.error) {
        errors.urlFile = renderUrlError(validationResult?.error);
      }
      if (!data?.voiceFileName?.trim()) {
        errors.voiceFileName = 'Voice file name is required';
      }
      if (!data?.voiceDescription?.trim()) {
        errors.voiceDescription = 'Voice description is required';
      }
    }
    if (
      voiceType?.type === 'upload-voice' &&
      voiceType?.isVisible === true &&
      data?.composeAddNewVoice
    ) {
      if (!data?.uploadFile) {
        errors.uploadFile = 'voice file is required';
      }
      if (!data?.voiceFileName?.trim()) {
        errors.voiceFileName = 'Voice file name is required';
      }
      if (!data?.voiceDescription?.trim()) {
        errors.voiceDescription = 'Voice description is required';
      }
    }
    if (
      voiceType?.type === 'record-voice' &&
      voiceType?.isVisible === true &&
      data.composeAddNewVoice
    ) {
      if (!data?.recordFile) {
        errors.recordFile = 'Voice file is required';
      }
      if (!data?.voiceFileName?.trim()) {
        errors.voiceFileName = 'Voice file name is required';
      }
      if (!data?.voiceDescription?.trim()) {
        errors.voiceDescription = 'Voice description is required';
      }
    }
    if (
      voiceType?.type === 'ivr-record-voice' &&
      voiceType?.isVisible === true &&
      data.composeAddNewVoice
    ) {
      if (!data?.recordIvrDescription?.trim()) {
        errors.recordIvrDescription = 'Type Message is required';
      }
    }
    // --------------------------------------------------------------
    // Validate Tab error
    // Tab 0
    checkError.tab0 = !!data?.getStartedName.trim();
    // Tab 1
    const contentTypeChecks = {
      text: () => !!data?.composeText,
      'call-flow': () => data?.composeCallflowId !== null,
      audio: () => data?.composeIVRId !== null,
      url: () => {
        const validationResult = validateURL(data?.composeVoiceUrl);
        return (
          !!data?.composeVoiceUrl && !validationResult.error && isUrlPlayable(data?.composeVoiceUrl)
        );
      },
    };
    checkError.tab1 = contentTypeChecks[data?.composeContentType]?.() || false;
    // Tab 2
    const tab2Conditions = [
      data?.configDIDNumberIds?.length !== 0,
      !(
        data?.getStartedNature === 'predictive-dialing' &&
        ((data?.configStartByAgentName === '' && data?.selectAgentOrGroup) ||
          (data?.configStartByGroupName === '' && !data?.selectAgentOrGroup))
      ),
      (!!data?.configCampaignStartOn || !!data?.configCampaignEndBy) &&
        new Date(data?.configCampaignEndBy) > new Date(data?.configCampaignStartOn),
      !!data?.configCampaignStatusName,
      !!data?.configCallStatusName,
    ];
    checkError.tab2 = tab2Conditions.every((condition) => condition);
    // Tab 3
    const recipientsChecks = {
      contact: () => !!data?.recipientsContactList.length,
      upload: () => !!data?.recipientsUploadFile.length,
    };
    checkError.tab3 = recipientsChecks[data?.recipientsContentType]?.() || false;

    // --------------------------------------------------------------
    if (data?.activeTabStep === 0) {
      if (!data?.getStartedName.trim()) {
        errors.getStartedName = 'name is required';
      }
    }
    if (data?.activeTabStep === 1) {
      if (data?.composeContentType === 'text') {
        if (!data?.composeText.trim()) {
          errors.composeText = 'campaign message is required';
        }
      }
      if (data?.composeContentType === 'call-flow') {
        if (!data?.composeCallflowId) {
          errors.composeCallflowId = 'call flow is required';
        }
      }
      if (data?.composeContentType === 'audio' && data?.composeIVRId === null) {
        errors.composeIVRId = 'ivr is required';
      }
      if (data?.composeContentType === 'url') {
        const validationResult = validateURL(data?.composeVoiceUrl);
        if (!data?.composeVoiceUrl) {
          errors.composeVoiceUrl = 'voice url is required';
        } else if (validationResult.error) {
          errors.composeVoiceUrl = renderUrlError(validationResult.error);
        } else if (!isUrlPlayable(data?.composeVoiceUrl)) {
          errors.composeVoiceUrl = 'url is not playable';
        }
      }
    }
    if (data.activeTabStep === 2) {
      if (data?.configDIDNumberIds?.length === 0) {
        errors.configDIDNumberIds = 'did number is required';
      }

      if (data?.getStartedNature === 'predictive-dialing') {
        const { configStartByAgentName, configStartByGroupName, selectAgentOrGroup } = data;

        if (configStartByGroupName === '' && selectAgentOrGroup === false) {
          errors.configStartByGroupName = 'group is required';
        } else if (configStartByAgentName === '' && selectAgentOrGroup === true) {
          errors.configStartByAgentName = 'agent is required';
        }
      }

      if (data?.configCampaignStartOn === '' || data?.configCampaignStartOn === 'Invalid Date') {
        errors.configCampaignStartOn = 'campaign start on is required';
      }
      if (data?.configCampaignEndBy === '' || data?.configCampaignEndBy === 'Invalid Date') {
        errors.configCampaignEndBy = 'campaign end by is required';
      }
      if (data?.configCampaignStartOn) {
        const firstDate = new Date(data?.configCampaignStartOn);
        const secondDate = new Date(data?.configCampaignEndBy);
        if (secondDate <= firstDate) {
          errors.configCampaignStartOn = 'enter a date before the campaign ends.';
          errors.configCampaignEndBy = 'enter a date after the campaign start.';
        }
      }
      if (data?.configCampaignStatusKey === '') {
        errors.configCampaignStatusKey = 'campaign status is required';
      }
      if (data?.configCallStatusKey === '') {
        errors.configCallStatusKey = 'call status is required';
      }
    }
    if (data?.activeTabStep === 3) {
      if (data?.recipientsContactList.length === 0 && data?.recipientsContentType === 'contact') {
        errors.recipientsContactList = 'contact list is required';
      }
      if (data?.recipientsUploadFile.length === 0 && data?.recipientsContentType === 'upload') {
        errors.recipientsUploadFile = 'upload file is required';
      }
    }
    setFormikFormErrors(checkError);
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      activeTabStep: 0,
      stepsLength: 4,
      clickTabValue: 0,
      clickedTabs: [0],
      composeData: '',
      composeAddNewVoice: false,
      recipientsFileSize: 0,
      recipientsFileName: '',
      voiceFileName: '',
      voiceDescription: '',
      voiceGender: '',
      urlFile: '',
      changeUrlFile: '',
      uploadFile: '',
      recordFile: '',
      momentaryStorageName: '',
      textDescription: '',
      recordIvrDescription: '',
      selectCategoryId: '',
      validUrl: false,

      getStartedName: '',
      getStartedNature: 'voice-blast',

      composeContentType: 'text',
      composeText: '',
      composeCallflowId: null,
      composeIVRId: null,
      composeVoiceUrl: '',

      configDIDNumbers: [],
      configCallRouting: 'sequential',

      selectAgentOrGroup: false,
      configStartByGroupId: '',
      configStartByAgentId: '',
      configCampaignStartOn: '',
      configCampaignEndBy: '',
      configEnableRetry: null,
      configRetryStatus: ['no-answer'],
      configRetryLimit: 1,
      configRetryInterval: 1,
      configRetryMethod: 'linear',
      configCampaignStatusKey: '',
      configCallStatusKey: '',
      recipientsContentType: 'contact',
      recipientsContactList: [],
      recipientsUploadFile: [],
      uploadCsvListName: '',
      campaignIsReady: false,
      recordingChannel: 'customer_side',
      configDIDNumberIds: [],
      // ------------------------
      composeCallflowName: '',
      composeIVRName: 'Basic IVR menu_2020',
      composeEditIVRName: '',
      composeCallflow: [],
      configStartByGroupName: '',
      configStartByAgentName: '',
      configCampaignStatusName: '',
      configCallStatusName: '',
      configRetryNoAnswer: '',
      configRetryBusy: '',
      configRetryFailed: '',
      tab0: true,
      tab1: true,
      tab2: true,
      tab3: true,
      tabErrorMessage: '',
      formikErrorTab: 0,
    },
    validate,
    onSubmit: () => {
      if (!formik.values.campaignIsReady && !formik.values.composeAddNewVoice) {
        formik.setFieldValue('activeTabStep', formik.values.clickTabValue);
      }
      if (formik.values.tabErrorMessage !== '') {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: formik.values.tabErrorMessage,
        });
      }

      if (formik.values.campaignIsReady && formik.values?.formikErrorTab === 0) {
        handleCampaignUpdate(formik);
      }
      if (
        formik.values.activeTabStep === 4 &&
        formik.values.clickTabValue === 4 &&
        formik.values?.formikErrorTab !== 0
      ) {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: 'Please fill out all the required fields before proceeding.',
        });
      }

      if (show?.type === 'voice-blast' && show?.isVisible && formik.values.campaignIsReady) {
        setShow({ isVisible: true, type: 'voice-blast' });
      }

      if (show?.type === 'predictive-blast' && show?.isVisible && formik.values.campaignIsReady) {
        setShow({ isVisible: true, type: 'predictive-dailing' });
      }

      if (!formik.values.clickedTabs.includes(formik.values.clickTabValue)) {
        formik.setFieldValue('clickedTabs', [
          ...formik.values.clickedTabs,
          formik.values.clickTabValue,
        ]);
      }

      if (
        voiceType?.type === 'text-voice' &&
        voiceType?.isVisible === true &&
        formik.values.composeAddNewVoice
      ) {
        alert('text-voice-convert function not add ');
      }

      if (
        voiceType?.type === 'text-voice-convert' &&
        voiceType?.isVisible === true &&
        formik.values.composeAddNewVoice
      ) {
        alert('text-voice-convert function not add ');
      }

      if (
        voiceType?.type === 'url-voice' &&
        voiceType.isVisible === true &&
        formik.values?.composeAddNewVoice
      ) {
        setLoading({ isLoading: true, type: 'url-voice' });
        handleAddUrlVoice(formik);
      }

      if (
        voiceType?.type === 'upload-voice' &&
        voiceType?.isVisible === true &&
        formik.values.composeAddNewVoice
      ) {
        setLoading({ isLoading: true, type: 'upload-voice' });
        handleAddUploadVoice(formik);
      }

      if (
        voiceType?.type === 'record-voice' &&
        voiceType?.isVisible === true &&
        formik.values.composeAddNewVoice
      ) {
        setLoading({ isLoading: true, type: 'record-voice' });
        handleAddRecordVoice(formik);
      }

      if (
        voiceType?.type === 'ivr-record-voice' &&
        voiceType?.isVisible === true &&
        formik.values.composeAddNewVoice
      ) {
        setVoiceType({ isVisible: true, type: 'ivr-record-voice', ivr: 'ivr' });
      }
    },
  });

  const handleClose = () => {
    setShow({ isVisible: false, type: show.type, page: '' });
    setVoiceType({ isVisible: false, type: 'text-voice' });
    formik.resetForm();
    navigate(-1);
  };

  useEffect(() => {
    if (type === 'voice-blast') {
      formik.setFieldValue('getStartedNature', 'voice-blast');
    } else {
      formik.setFieldValue('getStartedNature', 'predictive-dialing');
    }
  }, [type]);

  useEffect(() => {
    setLoading({ isLoading: true, type: 'campaigns-edit-data' });

    ListcampaignDetails(id)
      .then((result) => {
        setLoading({ isLoading: false, type: '' });
        const normalizedResult = normalize(result);
        const contactId = parseInt(result?.data?.id, 10);
        const contact = normalizedResult?.telephonyCallCampaigns[contactId];

        const didnumbers = contact?.relationships?.numberPlanRecords?.data || [];
        const didNumberIds = didnumbers?.map((item) => parseInt(item?.id, 10));
        const filteredDidNumbers = didNumberList
          ? didNumberList?.filter((item) => didNumberIds?.includes(parseInt(item?.id, 10)))
          : [];
        const didNumberArray = filteredDidNumbers?.map((item) => ({
          id: parseInt(item?.id, 10),
          value: item?.attributes?.number || '',
          type: 'did_numbers',
        }));

        const contactListData = contact?.relationships?.contactLists?.data || [];
        const contactListIds = contactListData?.map((item) => parseInt(item?.id, 10));
        const filteredcontactList = campainContactList
          ? campainContactList?.data?.filter((item) =>
              contactListIds?.includes(parseInt(item?.id, 10))
            )
          : [];
        const contactList = filteredcontactList?.map((item) => ({
          id: parseInt(item?.id, 10),
          value: item?.attributes?.name || '',
          type: 'contact_list',
        }));

        // // const contactDatas = contact?.relationships?.contacts;
        // const contactIds = contactDatas?.id;
        // const filteredcontact = campainContactList
        //   ? campainContactList?.data?.filter((item) =>
        // contactIds?.includes(parseInt(item?.id, 10)))
        //   : [];
        // const contacts = filteredcontact?.map((item) => ({
        //   id: parseInt(item?.id, 10),
        //   value: item?.attributes?.name || '',
        //   type: 'contact_list',
        // }));

        const contactData = contact?.relationships?.contacts?.data || [];
        const { attributes } = contact;
        formik.setFieldValue('getStartedName', attributes?.name);
        formik.setFieldValue('getStartedNature', attributes?.nature);
        formik.setFieldValue('composeContentType', attributes?.contentType);
        formik.setFieldValue('composeText', attributes?.text);
        formik.setFieldValue('composeCallflowId', attributes?.callFlowId);
        formik.setFieldValue('composeIVRId', attributes?.audioId);
        formik.setFieldValue('composeVoiceUrl', attributes?.url);
        formik.setFieldValue('configCallRouting', attributes?.routingStrategy);
        formik.setFieldValue('configStartByGroupId', attributes?.startByGroupId);
        formik.setFieldValue('configStartByAgentId', attributes?.startByAgentId);
        formik.setFieldValue('configCampaignStartOn', attributes?.startsAt);
        formik.setFieldValue('configCampaignEndBy', attributes?.endsAt);
        formik.setFieldValue(
          'configEnableRetry',
          attributes?.isRetryEnabled || formik.values?.configEnableRetry
        );
        formik.setFieldValue(
          'configRetryStatus',
          attributes?.retryReasonCode || formik.values?.configRetryStatus
        );
        formik.setFieldValue(
          'configRetryLimit',
          attributes?.retryLimit || formik.values?.configRetryLimit
        );
        formik.setFieldValue(
          'configRetryInterval',
          attributes?.retryInterval || formik.values?.configRetryInterval
        );
        formik.setFieldValue('configRetryMethod', attributes?.retryStrategy);
        formik.setFieldValue('configCampaignStatusKey', attributes?.campaignStatusApiId);
        formik.setFieldValue('configCallStatusKey', attributes?.callStatusApiId);
        formik.setFieldValue('configDIDNumberIds', didNumberArray);
        formik.setFieldValue('selectAgentOrGroup', !attributes?.startByGroupId);
        formik.setFieldValue('recipientsContactList', contactList);
        formik.setFieldValue('recipientsUploadFile', '');
        // formik.setFieldValue('configStartByGroupId', '');
        // formik.setFieldValue('configStartByAgentId', '');

        formik.setFieldValue(
          'recipientsContentType',
          contactData?.length === 0 ? 'contact' : 'upload'
        );
      })
      .catch(() => {})
      .finally(() => {});
  }, [id, didNumberList, campainContactList]);

  const getCountryNameById = (itemId, data) => {
    const foundCountry = data.find(
      ({ id: ListId }) => parseInt(ListId, 10) === parseInt(itemId, 10)
    );
    return foundCountry?.attributes?.name || '';
  };
  const getCountryNameById2 = (itemId, data) => {
    const foundCountry = data.find(
      ({ id: ListId }) => parseInt(ListId, 10) === parseInt(itemId, 10)
    );
    return foundCountry?.attributes?.first_name || '';
  };

  useEffect(() => {
    formik.setFieldValue(
      'configCampaignStatusName',
      getCountryNameById(formik?.values?.configCampaignStatusKey, campainList)
    );
  }, [formik?.values?.configCampaignStatusKey, campainList]);

  useEffect(() => {
    formik.setFieldValue(
      'configCallStatusName',
      getCountryNameById(formik?.values?.configCallStatusKey, campainList)
    );
  }, [formik?.values?.configCallStatusKey, campainList]);

  useEffect(() => {
    formik.setFieldValue(
      'configStartByGroupName',
      getCountryNameById(formik?.values?.configStartByGroupId, departmentsList)
    );
  }, [formik?.values?.configStartByGroupId, departmentsList]);

  useEffect(() => {
    formik.setFieldValue(
      'configStartByAgentName',
      getCountryNameById2(formik?.values?.configStartByAgentId, agentsList)
    );
  }, [formik?.values?.configStartByAgentId, agentsList]);

  return (
    <Layout
      title="Campaigns"
      headerTitle="Campaigns"
      favIcon="/favicon-campaign.ico"
      sideNavIcon="/assets/campaign-logo.svg"
    >
      <div className="voice-blast-wrapper pe-3 pb-3 vh-100 ">
        <div style={{ height: '100%' }}>
          {loading.type === 'campaigns-edit-data' && loading?.isLoading ? (
            <div
              style={{
                backgroundColor: 'white',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                height: '100%',
              }}
            >
              <SpinningLoader />
            </div>
          ) : (
            <div
              className="bg-white rounded shadow-1 p-md-4 p-2 py-5 pt-3 scroll-custom"
              style={{ height: '100%' }}
            >
              <div>
                <div className="d-flex align-items-center gap-2 mb-5 border-bottom pb-3 mx-sm-n4 px-sm-4 px-2 ">
                  <a
                    href="#/"
                    className="rounded d-flex align-items-center justify-content-center cursor-pointer bg-black-hover voice-main-back-btn"
                    style={{ width: '30px', height: '30px', background: '#E6E8F6' }}
                    onClick={() => navigate(-1)}
                  >
                    <img src="/campaign/back-small-arrow.svg" alt="Back to Voice Blast Campaigns" />
                  </a>
                  <h4 className="fs-15px fw-500 m-0">
                    Start Campaign-{' '}
                    <span className="text-secondary">
                      {type === 'voice-blast' ? 'Voice Blast' : 'Predictive Dialing'}
                    </span>
                  </h4>
                </div>
              </div>
              <VoiceblastStepper
                setShowModal={setShowModal}
                setVoiceType={setVoiceType}
                formik={formik}
                voiceCategoriesList={voiceCategoriesList}
                onCancel={handleClose}
                voiceLibraryList={voiceLibraryList}
                setVoiceLibraryList={setVoiceLibraryList}
                active={active}
                setActive={setActive}
                callflowList={callflowList}
                didNumberList={didNumberList}
                campainList={campainList}
                campainContactList={campainContactList}
                departmentsList={departmentsList}
                agentsList={agentsList}
                voiceLibraryListAll={voiceLibraryListAll}
                formikFormErrors={formikFormErrors}
                loading={loading}
                setToastAction={setToastAction}
              />
            </div>
          )}
        </div>
      </div>
      <AddVoiceModals
        show={showModal.type === 'add-voice-type' && showModal.isVisible}
        formik={formik}
        categories={voiceCategoriesList?.data}
        voicePlaying={voicePlaying}
        setVoicePlaying={setVoicePlaying}
        voiceType={voiceType}
        setVoiceType={setVoiceType}
        downloadAudio={downloadAudio}
        copyVoiceUrl={copyToClipboard}
        isLoading={loading?.isLoading && loading?.type === voiceType?.type}
        onClose={() => {
          setShowModal({ isVisible: false, type: '' });
          formik.setFieldValue('composeAddNewVoice', false);
        }}
      />
      <PreViewModal
        show={showModal?.type === 'pre-view-modal' && showModal?.isVisible}
        onCancel={() => {
          setShowModal({ isVisible: false, type: '' });
        }}
        onSubmit={() => {
          setShowModal({ isVisible: false, type: '' });
          setTimeout(() => {
            setToastAction({
              isVisible: true,
              type: 'success',
              message: 'Campaign published successfully.',
            });
          }, 1000);
          setTimeout(() => {
            navigate('/campaigns');
          }, 2000);
        }}
      />
      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </Layout>
  );
}

export default CampaignsEdit;
