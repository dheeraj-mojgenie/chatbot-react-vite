import {
  handleDeleteMethod,
  handleGetMethod,
  handlePatchMethod,
  handlePostMethod,
} from '../../../api-config/methods';

export function VendorNumberPlanRecordsList(
  search = '',
  pageNumber = 1,
  numberType = '',
  isEnable = ''
) {
  return handleGetMethod('/telephony/admin/vendor-number-plan-records', {
    params: {
      search,
      'page[number]': pageNumber,
    },
  });
}

export function VendorNumberPlanRecordsEditPaginatedTelephony(data) {
  return handlePatchMethod(`/telephony/admin/vendor-number-plan-records/${data?.id}`, {
    data,
  });
}

export function VendorNumberPlanRecordsDelete(id) {
  return handleDeleteMethod(`/telephony/admin/vendor-number-plan-records/${id}`);
}

export function VendorNumberPlanRecordsListWithFilter(
  search = '',
  pageNumber = 1
  // country,
  // state
  // numberType,
  // voiceOrSms,
  // lastNumberFind
) {
  return handleGetMethod('/telephony/admin/vendor-number-plan-records', {
    params: {
      search,
      'page[number]': pageNumber,
      // 'filter[country_id]': country,
      // 'filter[state_id]': state,
      // 'filter[number_type]': numberType,
      // 'filter[voice_or_sms]': voiceOrSms,
      // 'filter[last_number]': lastNumberFind,
    },
  });
}

export function CreateNumberOrder(data) {
  return handlePostMethod(`/admin/order`, {
    data,
  });
}

export function PaymentRazorpay(data) {
  return handlePostMethod('/admin/payment', { data });
}
