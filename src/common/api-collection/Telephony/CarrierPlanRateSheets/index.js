import axios from 'axios';

import {
  handleDeleteMethod,
  handleGetMethod,
  handlePatchMethod,
  handlePostMethod,
} from '../../../api-config/methods';

export function ListPaginatedCarrierPlanRateSheetsCSVExport(
  paramsData,
  type = 'csv',
  search = '',
  data = { data: [] }
) {
  return handlePostMethod(
    `/telephony/admin/vendor-carrier-plan-rate-sheets/actions/bulk-export?type=${type}&search=${search}&filter[sheets.country_id]=${paramsData?.countryId}&filter[sheets.state_id]=${paramsData?.stateId}&filter[sheets.city_id]=${paramsData?.cityId}&filter[sheets.carrier_plan_id]=${paramsData?.carrierPlanId}&filter[sheets.area_code]=${paramsData?.areaCode}&filter[sheets.is_enabled]=${paramsData?.isEnabled}&filter[type]=${paramsData?.type}&filter[created_at]=${paramsData?.createdAt}`,
    data
  );
}

export function ListPaginatedCarrierPlanRateSheetsSetValuePreview(data) {
  return handlePostMethod('/telephony/admin/vendor-carrier-plan-rate-sheets/actions/set-value', {
    data,
  });
}

export function SetValueFilteredPreview(data) {
  return handlePostMethod(
    '/telephony/admin/vendor-carrier-plan-rate-sheets/actions/bulk-update/preview',
    { data }
  );
}

export function ListPaginatedCarrierPlanRateSheets(
  search = '',
  pageNumber = 1,
  carrierPlanId = '',
  countryId = '',
  stateId = '',
  cityId = '',
  areaCode = '',
  isEnabled = '',
  PlanType = ''
) {
  return handleGetMethod('/telephony/admin/vendor-carrier-plan-rate-sheets', {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[carrier_plan_id]': carrierPlanId,
      'filter[country_id]': countryId,
      'filter[state_id]': stateId,
      'filter[city_id]': cityId,
      'filter[area_code]': areaCode,
      'filter[is_enabled]': isEnabled,
      // 'filter[type]': PlanType,
    },
  });
}

export function CreateCarrierPlanRateSheet(data) {
  return handlePostMethod('/telephony/admin/vendor-carrier-plan-rate-sheets', { data });
}

export function ListUpdatedDatesForRateSheets(year = '', month = '') {
  return handleGetMethod('/telephony/admin/vendor-carrier-plan-rate-sheets/queries/dates', {
    params: {
      year,
      month,
    },
  });
}

export function EnableCarrierPlanRateSheet(Id) {
  const data = {
    type: 'telephony_vendor_carrier_plan_rate_sheets',
    id: parseInt(Id, 10),
  };

  return handlePatchMethod(
    `/telephony/admin/vendor-carrier-plan-rate-sheets/${Id}/actions/enable`,
    { data }
  );
}

export function DisableCarrierPlanRateSheet(Id) {
  const data = {
    type: 'telephony_vendor_carrier_plan_rate_sheets',
    id: parseInt(Id, 10),
  };

  return handlePatchMethod(
    `/telephony/admin/vendor-carrier-plan-rate-sheets/${Id}/actions/disable`,
    { data }
  );
}

export function DeleteCarrierPlanRateSheet(Id) {
  return handleDeleteMethod(`/telephony/admin/vendor-carrier-plan-rate-sheets/${Id}`);
}

export function ExportCarrierPlanRateSheet(data, type) {
  return handlePostMethod(
    `/telephony/admin/vendor-carrier-plan-rate-sheets/actions/bulk-export?type=${type}`,
    data
  );
}

export function UpdateCarrierPlanRateSheet(data) {
  return handlePatchMethod(`/telephony/admin/vendor-carrier-plan-rate-sheets/${data?.id}`, {
    data,
  });
}

export function CreateCarrierPlanRateSheetSetValue(data) {
  return handlePostMethod('/telephony/admin/vendor-carrier-plan-rate-sheets/actions/set-value', {
    data,
  });
}

export function CarrierPlanRateSheetExportPreview(data) {
  return handlePostMethod(
    '/telephony/admin/vendor-carrier-plan-rate-sheets/actions/bulk-update/preview',
    {
      data,
    }
  );
}
