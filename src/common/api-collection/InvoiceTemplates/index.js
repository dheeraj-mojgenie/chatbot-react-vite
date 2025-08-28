import {
  handleDeleteMethod,
  handleGetMethod,
  handlePatchMethod,
  handlePostMethod,
} from '../../api-config/methods';

export function InvoiceTemplatesLists() {
  return handleGetMethod('/admin/saas/invoice-template');
}

export function InvoiceTemplatesListGetByid(id) {
  return handleGetMethod(`/admin/saas/invoice-template/${id}`);
}

export function UpdateInvoiceTemplatesLists(data, id) {
  return handlePatchMethod(`/admin/saas/invoice-template/${id}`, { data });
}

export function InvoiceAddressList() {
  return handleGetMethod('/admin/saas/address');
}

export function UpdateInvoiceAddress(data, id) {
  return handlePatchMethod(`/admin/saas/address/${id}`, { data });
}

export function InvoiceSequencesLists() {
  return handleGetMethod('/admin/saas/invoice-sequence');
}

export function CreateInvoiceSequences(data) {
  return handlePostMethod('/admin/saas/invoice-sequence', { data });
}

export function TaxesSettingsLists(search, pageNumber) {
  return handleGetMethod('/admin/saas/tax', {
    params: {
      search,
      'page[number]': pageNumber,
    },
  });
}

export function UpdateTaxesSettings(data, id) {
  return handlePatchMethod(`/admin/saas/tax/${id}`, { data });
}

export function InvoiceSettingLists() {
  return handleGetMethod('/admin/saas/invoice-setting');
}

export function UpdateInvoiceSetting(data, id) {
  return handlePatchMethod(`/admin/saas/invoice-setting/${id}`, { data });
}

export function InvoiceCouponLists(
  search = '',
  page = 1,
  startDate = '',
  endDate = '',
  status = null
) {
  return handleGetMethod('/admin/saas/coupon', {
    params: {
      search,
      'page[number]': page,
      'filter[date_range_from]': startDate,
      'filter[date_range_to]': endDate,
      'filter[is_enabled]': status,
    },
  });
}

export function InvoiceCreateCoupon(data) {
  return handlePostMethod('/admin/saas/coupon', { data });
}

export function InvoiceUpdateCoupon(data, id) {
  return handlePatchMethod(`/admin/saas/coupon/${id}`, { data });
}

export function InvoiceCouponDetails(id) {
  return handleGetMethod(`/admin/saas/coupon/${id}`, {});
}

export function InvoiceDeleteCoupon(data, id) {
  return handleDeleteMethod(`/admin/saas/coupon/${id}`, { data });
}

export function BulkDeleteCoupon(data) {
  return handleDeleteMethod('/admin/saas/coupon/actions/bulk-delete', { data });
}

export function BulkEnableAndDesable(data) {
  return handlePatchMethod('/admin/saas/coupon/actions/activation', { data });
}

export function BulkExportCoupon(data) {
  return handlePostMethod('/admin/saas/coupon/actions/bulk-export', { data });
}
