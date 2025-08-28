import {
  handleGetMethod,
  handlePostMethod,
  handlePatchMethod,
  handleDeleteMethod,
} from '../../../api-config/methods';

export const TelephonyCampaignVoiceBlast = (
  search = '',
  page = 1,
  filterStatus = null,
  filterArchived = null,
  filterNature = null
) => {
  return handleGetMethod(`/telephony/admin/telephony-campaigns`, {
    params: {
      search,
      'page[number]': page,
      'filter[status]': filterStatus,
      'filter[is_archived]': filterArchived,
      'filter[nature]': filterNature,
    },
  });
};

export const TelephonyCampaignsPredictiveDialing = (
  search = '',
  page = 1,
  filterStatus = null,
  filterArchived = null
) => {
  return handleGetMethod(`/telephony/admin/telephony-campaigns-list`, {
    params: {
      search,
      'page[number]': page,
      'filter[status]': filterStatus,
      'filter[is_archived]': filterArchived,
    },
  });
};

export const TelephonyUpcomingCampaigns = (
  search = '',
  page = 1,
  filterStatus = null,
  filterArchived = null,
  filterNature = null
) => {
  return handleGetMethod(`/telephony/admin/telephony-upcoming-campaign`, {
    params: {
      search,
      'page[number]': page,
      'filter[status]': filterStatus,
      'filter[is_archived]': filterArchived,
      'filter[nature]': filterNature,
    },
  });
};

export const StartCampaign = (data) => {
  return handlePostMethod(`/telephony/admin/campaign-operations/start`, {
    data,
  });
};

export const CallDetailsApi = (searchTerm, page = 1, callStatus, campainId) => {
  return handleGetMethod(`/telephony/admin/telephony-campaigns/${campainId}/actions/call-details`, {
    params: {
      search: searchTerm,
      'page[number]': page,
      'filter[campaign_id]': campainId,
      'filter[status]': callStatus,
    },
  });
};

// =================================================

export const VendorCallFlowList = () => {
  return handleGetMethod(`/telephony/admin/vendor-call-flow/actions/listWithoutPaginaton`);
};
export function VendorVoiceCategoryList(search = '') {
  return handleGetMethod('/telephony/admin/vendor-voice-category', {
    params: {
      search,
    },
  });
}
export function VendorVoiceLibraryList(search = '', categoryId) {
  return handleGetMethod(`/telephony/admin/vendor-voice-library/actions/listWithoutPaginaton`, {
    params: {
      search,
      'filter[category_id]': categoryId,
    },
  });
}
export function VendorVoiceLibraryListAll() {
  return handleGetMethod(`/telephony/admin/vendor-voice-library/actions/listWithoutPaginaton`);
}
export const VendorNumberPlanRecords = () => {
  return handleGetMethod(`/telephony/admin/vendor-number-plan-records/queries/all`);
};
export const VendorApilibraryListAll = () => {
  return handleGetMethod(`/telephony/admin/vendor-api-libraries/queries/all`);
};
export const TelephonyDepartmentsList = () => {
  return handleGetMethod(`/telephony/departments`);
};
export const TelephonyAgentsList = (search = '') => {
  return handleGetMethod('/telephony/agents/', {
    params: {
      search,
      'filter[is_active]': true,
    },
  });
};
export const TelephonyContactList = (search = '') => {
  return handleGetMethod(`/telephony/admin/telephony-contact-list`, {
    params: {
      search,
    },
  });
};
export const ListcampaignDetails = (id) => {
  return handleGetMethod(`/telephony/admin/telephony-campaigns/${id}`);
};
export const TelephonyCampaignsCreate = (data) => {
  return handlePostMethod('/telephony/admin/telephony-campaigns', { data });
};
export const TelephonyCampaignsUpdate = (data) => {
  return handlePatchMethod(`/telephony/admin/telephony-campaigns/${data?.id}`, { data });
};
export const CampaignDeactivate = (data) => {
  return handlePatchMethod(`/telephony/admin/telephony-campaigns/${data?.id}/actions/deactivate`, {
    data,
  });
};
export const CampaignActivate = (data) => {
  return handlePatchMethod(`/telephony/admin/telephony-campaigns/${data?.id}/actions/activate`, {
    data,
  });
};
export const CampaignDuplicate = (data, id) => {
  return handlePostMethod(`/telephony/admin/telephony-campaigns/${id}/actions/duplicate`, {
    data,
  });
};
export const DeleteContactList = (data, id) => {
  return handleDeleteMethod(`/telephony/admin/telephony-campaigns/${id}`, { data });
};
export const CampaignArchive = (data) => {
  return handlePatchMethod(`/telephony/admin/telephony-campaigns/${data?.id}/actions/archive`, {
    data,
  });
};
export const CampaignUnarchive = (data) => {
  return handlePatchMethod(`/telephony/admin/telephony-campaigns/${data?.id}/actions/unarchive`, {
    data,
  });
};
export const VendorVoiceLibraryAddRecordVoice = (data) => {
  return handlePostMethod('/telephony/admin/vendor-voice-library', { data });
};
export const VendorVoiceLibraryAddUploadVoice = (data) => {
  return handlePostMethod('/telephony/admin/vendor-voice-library', { data });
};
export const VendorVoiceLibraryAddUrlVoice = (data) => {
  return handlePostMethod('/telephony/admin/vendor-voice-library', { data });
};
