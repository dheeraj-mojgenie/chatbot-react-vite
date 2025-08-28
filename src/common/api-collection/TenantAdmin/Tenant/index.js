import {
  handleDeleteMethod,
  handleGetMethod,
  handlePatchMethod,
  handlePostMethod,
} from '../../../api-config/methods';

export function TenantPaginatedLists(
  search = '',
  pageNumber = 1,
  isEnabled = null,
  tenantId = '',
  activeTab = ''
) {
  return handleGetMethod('/admin/saas/organizations', {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[is_active]': isEnabled === true ? isEnabled : null,
      'filter[is_restricted]': activeTab === 'restricted' ? true : null,
      'filter[is_favourite]': activeTab === 'favourites' ? true : null,
    },
  });
}

export function TenantAllLists() {
  return handleGetMethod('/admin/saas/organizations/queries/get-all');
}

export function TenantDetailsLists(id) {
  return handleGetMethod(`/admin/saas/organizations/${id}`);
}

export function ToggleFavourite(data, id) {
  return handlePatchMethod(`/admin/saas/organizations/${id}/actions/toggle-favourite`, { data });
}

export function ToggleRestriction(data, id) {
  return handlePatchMethod(`/admin/saas/organizations/${id}/actions/toggle-restriction`, { data });
}

export function TenantsActivation(data, id) {
  return handlePatchMethod(`/admin/saas/organizations/${id}/actions/activation`, { data });
}

export function TenantsDeActivation(data, id) {
  return handlePatchMethod(`/admin/saas/organizations/${id}/actions/deactivation`, { data });
}

export function ResendEmailVerificationOTP(data, id) {
  return handlePostMethod(`/admin/users/${id}/actions/resend-otp`, {
    data,
  });
}

export function ManageTenantsDelete(data) {
  return handleDeleteMethod(`/admin/saas/organizations/${data?.id}`);
}

// export function ResendPhoneVerificationOTP(data, id) {
//   return handlePostMethod(`/admin/users/${id}/actions/phone-otp`, {
//     data,
//   });
// }

export function TenantCreating(data) {
  return handlePostMethod('/admin/saas/organizations', { data });
}

export function TenantUpdating(data, id) {
  return handlePatchMethod(`/admin/saas/organizations/${id}`, { data });
}

export function TenantAllPlans() {
  return handleGetMethod('/admin/saas/all-plans');
}

export function KycDocumentUploads(data) {
  return handlePostMethod('/admin/saas/kyc-document-uploads', { data });
}

// ===================================================================================

export function TenantUsersPaginatedLists(
  search = '',
  pageNumber = 1,
  isEnabled = null,
  tenantId = ''
) {
  return handleGetMethod('/admin/saas/users', {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[is_active]': isEnabled,
      'filter[organization_id]': tenantId,
    },
  });
}

export function TenantUsersDetailsLists(id) {
  return handleGetMethod(`/admin/saas/users/${id}`);
}

export function TenantUserCreating(data) {
  return handlePostMethod('/admin/saas/users', { data });
}

export function TenantUserDelete(data) {
  return handleDeleteMethod(`/admin/users/${data?.id}`);
}

// =========================================================================================

export function KycApprovalLists(search = '', pageNumber = 1, isActive = null, status = '') {
  return handleGetMethod('/admin/saas/organizations/queries/get-all-for-kyc', {
    params: {
      search,
      'page[number]': pageNumber,
      'filter[is_active]': isActive,
      'filter[status]': status,
    },
  });
}

export function TenantIdByKycDocumentList(id) {
  return handleGetMethod('/admin/saas/kyc-document-uploads', {
    params: {
      'filter[organization_id]': id,
    },
  });
}

export function GetKycSpecifications() {
  return handleGetMethod('admin/telephony-kyc-document-specifications');
}

export function KycDocumentApprove(data, id) {
  return handlePostMethod(`/admin/saas/kyc-document-uploads/${id}/actions/approve`, {
    data,
  });
}

export function KycDocumentReject(data, id) {
  return handlePostMethod(`/admin/saas/kyc-document-uploads/${id}/actions/reject`, {
    data,
  });
}

export function KycDocumentDelete(id) {
  return handleDeleteMethod(`/admin/saas/kyc-document-uploads/${id}`);
}

// =====================================================

export function AgentLicensesGet(id) {
  return handleGetMethod(`/admin/saas/agent-license/${id}`);
}

export function CreditBalanceGet(id) {
  return handleGetMethod(`/admin/saas/telephony-wallet/${id}`);
}

export function VirtualNumberGet(id) {
  return handleGetMethod(`/admin/saas/telephony-customer-number/${id}`);
}

export function TransactionGet(id) {
  return handleGetMethod(`/admin/saas/customer-payments/${id}`);
}
