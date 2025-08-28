import { handleGetMethod } from '../../api-config/methods';

export function GetPublicLoginPolicy() {
  return handleGetMethod('/auth/login-policies/queries/current-policy', {});
}

export function GetPublicLoginAdminPolicy() {
  return handleGetMethod('/auth/login-policies/queries/admin-current-policy', {});
}
