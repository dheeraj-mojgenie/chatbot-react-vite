import {
  handleGetMethod,
  handlePostMethod,
  handlePatchMethod,
  handleDeleteMethod,
} from '../../../api-config/methods';

export const ListWithoutPaginationContactList = (search = null) => {
  return handleGetMethod(`/telephony/admin/telephony-contact-list`, {
    params: {
      search,
    },
  });
};

export const ListTelephonyContacts = (search = null, pageNumber = null, contactListId = null) => {
  return handleGetMethod(`/telephony/admin/telephony-contact`, {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[contact_list_id]': contactListId,
    },
  });
};

export const GetTelephonyContact = (id) => {
  return handleGetMethod(`/telephony/admin/telephony-contact/${id}`);
};

export const CreateTelephonyContact = (data) => {
  return handlePostMethod('/telephony/admin/telephony-contact', { data });
};
export const UpdateTelephonyContact = (data) => {
  return handlePatchMethod(`/telephony/admin/telephony-contact/${data?.id}`, {
    data,
  });
};

export const CreateContactList = (data) => {
  return handlePostMethod('/telephony/admin/telephony-contact-list', { data });
};
export const UpdateContactList = (data) => {
  return handlePatchMethod(`/telephony/admin/telephony-contact-list/${data?.id}`, { data });
};
export const DuplicateContactList = (data) => {
  return handlePostMethod(`/telephony/admin/telephony-contact-list/${data.id}/actions/duplicate`, {
    data,
  });
};
export const DeleteContactList = (id) => {
  return handleDeleteMethod(`/telephony/admin/telephony-contact-list/${id}`);
};

export const ExportBulkTelephonyContact = (contactsId) => {
  return handleGetMethod('/telephony/admin/telephony-contact/actions/bulk-export', {
    params: {
      'filter[telephony_contacts.id]': contactsId,
    },
  });
};
export const BulkImportTelephonyContactsFromCsv = (listId = null, CsvString) => {
  return handlePostMethod(
    `/telephony/admin/telephony-contact/actions/bulk-import/${listId}`,
    CsvString
  );
};
export const CopyOrBulkCopyContacts = (data) => {
  return handlePostMethod(`/telephony/admin/telephony-contact/actions/copy-or-bulkcopy`, {
    data,
  });
};
export const BulkmoveTelephonyContact = (data) => {
  return handlePatchMethod('/telephony/admin/telephony-contact/actions/bulk-move', {
    data,
  });
};
export const BulkdeleteTelephonyContact = (data) => {
  return handleDeleteMethod(`/telephony/admin/telephony-contact/actions/bulk-delete`, { data });
};

export const MoveTelephonyContact = (data) => {
  return handlePatchMethod(`/telephony/admin/telephony-contact/${data?.id}/actions/move`, {
    data,
  });
};
export const DeleteTelephonyContact = (id) => {
  return handleDeleteMethod(`/telephony/admin/telephony-contact/${id}`);
};
