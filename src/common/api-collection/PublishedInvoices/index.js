import { handleGetMethod, handlePatchMethod } from '../../api-config/methods';

export function PublishedInvoicesList(search = '', page = 1, isArchived = false) {
  return handleGetMethod('/admin/saas/invoices', {
    params: {
      search,
      'page[number]': page,
      'filter[is_archived]': isArchived,
    },
  });
}

export function PublishInvoiceArchiveAndUnArchive(id, data) {
  return handlePatchMethod(`/admin/saas/invoices/${id}/actions/archive`, { data });
}
