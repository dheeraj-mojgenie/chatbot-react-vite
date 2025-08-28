import { data } from 'jquery';
import {
  handleDeleteMethod,
  handleGetMethod,
  handlePatchMethod,
  handlePostMethod,
} from '../../../api-config/methods';

export function VendorNumberPlanRecordsListPaginatedTelephony(
  search = '',
  pageNumber = 1,
  planId = '',
  countryId = '',
  stateId = '',
  cityId = '',
  mrc = '',
  channels = ''
) {
  return handleGetMethod('/telephony/admin/vendor-number-plan-records', {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[number_plan_id]': planId,
      'filter[country_id]': countryId,
      'filter[state_id]': stateId,
      'filter[city_id]': cityId,
      'filter[monthly_recurring_cost]': mrc,
      'filter[channels]': channels,
    },
  });
}

export function VendorNumberPlanRecordCreate(data) {
  return handlePostMethod('/telephony/admin/vendor-number-plan-records', {
    data,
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

export function VendorNumberPlanRecordImport(data, type = 'csv') {
  return handlePostMethod(
    `/telephony/admin/vendor-number-plan-records/actions/bulk-import?type=${type}`,
    data
  );
}

export function VendorNumberPlanRecordSetValueBulkUpdate(data) {
  return handlePostMethod(
    '/telephony/admin/vendor-number-plan-records/actions/bulk-update/preview',
    {
      data,
    }
  );
}

export function VendorNumberPlanRecordSetValuePreview(data) {
  return handlePostMethod('/telephony/admin/vendor-number-plan-records/actions/set-value', {
    data,
  });
}

export function VendorNumberPlanRecordDidPlanHistory(year = '', month = '') {
  return handleGetMethod('/telephony/admin/vendor-number-plan-records/queries/dates', {
    params: {
      year,
      month,
    },
  });
}

export function VendorNumberPlanRecordDidPlanHistoryExport(
  date = '2024-12-4',
  type = 'csv',
  data = []
) {
  return handlePostMethod(
    `/telephony/admin/vendor-number-plan-records/actions/date-wise-history-export?type=${type}&filter[created_at]=${date}`,
    { data }
  );
}

// ===================================================================
export function VendorNumberPlanRecordBulkExport(
  type = 'csv',
  search = '',
  countryId = '',
  stateId = '',
  cityId = '',
  mrc = '',
  channels = '',
  updated_at = '',
  data = { data: [] }
) {
  return handlePostMethod(
    `/telephony/admin/vendor-number-plan-records/actions/bulk-export?type=${type}&search=${search}&filter[country_id]=${countryId}&filter[state_id]=${stateId}&filter[city_id]=${cityId}&filter[monthly_recurring_cost]=${mrc}&filter[channels]=${channels}&filter[updated_at]=${updated_at}`,
    data
  );
}

export function CustomersideListPaginatedTelephonyVendorNumberPlanRecords(
  search = '',
  pageNumber = 1,
  countryId = '',
  stateId = '',
  cityId = '',
  mrc = '',
  channels = '',
  numberType = '',
  number = ''
) {
  return handleGetMethod('/telephony/admin/customer/vendor-number-plan-records', {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[country_id]': countryId,
      'filter[state_id]': stateId,
      'filter[city_id]': cityId,
      'filter[monthly_recurring_cost]': mrc,
      'filter[channels]': channels,
      'filter[number_plans.number_type]': numberType,
      'filter[number]': number,
    },
  });
}

export function GetTelephonyVendorNumberPlanRecord(planId) {
  return handleGetMethod(`/telephony/admin/vendor-number-plan-records/${planId}`);
}

export function ListUpdatedDatesNumberPlanRecords() {
  return handleGetMethod('/telephony/admin/vendor-number-plan-records/queries/dates', {
    params: {
      year: '',
      month: '',
    },
  });
}

export function ListAllTelephonyVendorNumberPlanRecords() {
  return handleGetMethod('/telephony/admin/vendor-number-plan-records/queries/all');
}

export function ExportTelephonyVendorNumber(
  type = 'csv',
  search,
  countryId,
  stateId,
  cityId,
  mrc,
  channels,
  updated_at
) {
  return handlePostMethod(
    `/telephony/admin/vendor-number-plan-records/actions/bulk-export?type=${type}`,
    {
      params: {
        search,
        'filter[country_id]': countryId,
        'filter[state_id]': stateId,
        'filter[city_id]': cityId,
        'filter[monthly_recurring_cost]': mrc,
        'filter[channels]': channels,
        'filter[updated_at]': updated_at,
      },
    }
  );
}
