import {
  handleDeleteMethod,
  handleGetMethod,
  handlePatchMethod,
  handlePostMethod,
} from '../../../api-config/methods';

export function ListPaginatedCarrierGroupsUsage(
  search = '',
  isEnabled = '',
  type = '',
  GroupId
  // carrierId = '',
  // pageNumber = 1
) {
  return handleGetMethod(`/telephony/admin/vendor-carrier-group-usages`, {
    params: {
      search,
      'filter[carriers.is_enabled]': isEnabled,
      'filter[type]': type,
      'filter[carrier_groups.id]': GroupId,
      // 'filter[carriers.id]': carrierId,
      // 'page[number]': pageNumber,
    },
  });
}

export function CreateCarrierGroupUsage(data) {
  return handlePostMethod('/telephony/admin/vendor-carrier-group-usages', { data });
}

export function CSVExportCarrierGroupUsage(data = []) {
  return handlePostMethod(
    '/telephony/admin/vendor-carrier-group-usages/actions/bulk-export?type=excel',
    {
      data,
    }
  );
}

export function DeleteCarrierGroupUsage(id) {
  return handleDeleteMethod(`/telephony/admin/vendor-carrier-group-usages/${id}`);
}

export function ListPaginatedCarrierGroups(search = '', page, isEnable, type, carrierId) {
  return handleGetMethod('/telephony/admin/vendor-carrier-group-usages', {
    params: {
      search,
      'page[number]': page,
      'filter[carriers.is_enabled]': isEnable,
      '[type]': type,
      'filter[carriers.id]': carrierId,
    },
  });
}
export function ListAllCarrierGroupUsages() {
  return handleGetMethod('/telephony/admin/vendor-carrier-group-usages');
}

export function ListAllLotMrc() {
  return handleGetMethod('/telephony/admin/vendor-lot-monthly-recurring-cost');
}

export function CsvExportLotMrc(data = []) {
  return handlePostMethod(
    '/telephony/admin/vendor-lot-monthly-recurring-cost/actions/bulk-export?type=csv',
    {
      data,
    }
  );
}

export function ListPaginatedLotMrc(page, search = '') {
  return handleGetMethod('/telephony/admin/vendor-lot-monthly-recurring-cost', {
    params: {
      search,
      'page[number]': page,
    },
  });
}

export function UpdateCarrierGroupUsage(data) {
  return handlePatchMethod(`/telephony/admin/vendor-carrier-group-usages/${data?.id}`, { data });
}

export function GetCarrierGroupUsage(groupId = 12) {
  return handleGetMethod(`/telephony/admin/vendor-carrier-group-usages/${groupId}`);
}
