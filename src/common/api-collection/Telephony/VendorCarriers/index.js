import {
  handleDeleteMethod,
  handleGetMethod,
  handlePatchMethod,
  handlePostMethod,
} from '../../../api-config/methods';

export function ListPaginatedCarriers(
  search = '',
  pageNumber = 1,
  countrieName = '',
  isEnabled = '',
  carrierGroupId = ''
) {
  return handleGetMethod('/telephony/admin/vendor-carriers', {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[region]': countrieName,
      'filter[is_enabled]': isEnabled,
      'filter[carrier_group_id]': carrierGroupId,
    },
  });
}

export function ListPaginatedLocalSwitch(
  search = '',
  pageNumber = 1,
  isEnabled = '',
  carrierId = '',
  carrierGroupId = ''
) {
  return handleGetMethod('/telephony/admin/vendor-local-switches', {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[is_enabled]': isEnabled,
      'filter[carrier_id]': carrierId,
      'filter[carrier_group_id]': carrierGroupId,
    },
  });
}

export function AddExistingCarriersToGroup(groupId, data) {
  return handlePatchMethod(`/telephony/admin/vendor-carrier-groups/${parseInt(groupId, 10)}`, {
    data: {
      type: 'telephony_vendor_carrier_groups',
      id: parseInt(groupId, 10),
      relationships: {
        carriers: {
          data,
        },
      },
    },
  });
}

export function ListAllCarriers() {
  return handleGetMethod('/telephony/admin/vendor-carriers/queries/all');
}

export function GetCarrier(carrierId) {
  return handleGetMethod(`/telephony/admin/vendor-carriers/${carrierId}`);
}

export function CreateCarrier(data) {
  return handlePostMethod('/telephony/admin/vendor-carriers', { data });
}

export function CreateLocalSwitch(data) {
  return handlePostMethod('/telephony/admin/vendor-local-switches', { data });
}

export function UpdateCarrier(data, carrierId) {
  return handlePatchMethod(`/telephony/admin/vendor-carriers/${carrierId}`, { data });
}

export function DeleteCarrier(carrierId) {
  return handleDeleteMethod(`/telephony/admin/vendor-carriers/${carrierId}`);
}

export function BulkDeleteCarriers(data) {
  return handleDeleteMethod('/telephony/admin/vendor-carriers/actions/bulk-delete', {
    data: {
      data,
    },
  });
}

export function GetCarrierGroupDetails(carrierId, isEnabled, activeCountry, search) {
  function checkEnabled() {
    if (isEnabled === 'enabled') {
      return true;
    }
    if (isEnabled === 'disabled') {
      return false;
    }
    return '';
  }
  return handleGetMethod(
    `/telephony/admin/vendor-carriers?search=${search}&filter[region]=${
      !activeCountry ? '' : activeCountry
    }&filter[is_enabled]=${checkEnabled()}&filter[carrier_group_id]=${carrierId}`
  );
}

export function ListCountries() {
  return handleGetMethod('/admin/countries');
}

export function ExportLocalSwitch(data, type) {
  return handlePostMethod(
    `/telephony/admin/vendor-local-switches/actions/bulk-export?type=${type}`,
    {
      data,
    }
  );
}

export function DeleteLocalSwitch(localSwitchId) {
  return handleDeleteMethod(`/telephony/admin/vendor-local-switches/${localSwitchId}`);
}

export function GetPaginatedBatches(search = '', pageNumber, carrierId = '', isEnable = '') {
  return handleGetMethod('/telephony/admin/vendor-batches', {
    params: {
      search,
      // 'page[number]': pageNumber,
      'filter[carrier_id]': carrierId,
      // 'filter[is_enabled]': isEnable,
    },
  });
}

export function AddBatch(data) {
  return handlePostMethod('/telephony/admin/vendor-batches', { data });
}

export function GetAllCarrierPlans() {
  return handleGetMethod('/telephony/admin/vendor-carrier-plans/queries/all');
}

export function DeleteBatch(batchId) {
  return handleDeleteMethod(`/telephony/admin/vendor-batches/${batchId}`);
}

export function GetCarrierPlansPackage(type) {
  return handleGetMethod(
    `/telephony/admin/vendor-carrier-packages/queries/all?filter[type]=${type}`
  );
}

export function ExportBatch(data, type) {
  return handlePostMethod(
    `/telephony/admin/vendor-carrier-plans/actions/bulk-export?type=${type}`,
    {
      data,
    }
  );
}

export function ExportVendorBatch(data, type) {
  return handlePostMethod(`/telephony/admin/vendor-batches/actions/bulk-export?type=${type}`, {
    data,
  });
}

export function EnableCarrier(id) {
  const data = {
    type: 'telephony_vendor_carriers',
    id: parseInt(id, 10),
  };
  return handlePatchMethod(`/telephony/admin/vendor-carriers/${id}/actions/enable`, { data });
}

export function DisableCarrier(id) {
  const data = {
    type: 'telephony_vendor_carriers',
    id: parseInt(id, 10),
  };
  return handlePatchMethod(`/telephony/admin/vendor-carriers/${id}/actions/disable`, { data });
}
