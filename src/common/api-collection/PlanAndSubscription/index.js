import {
  handleDeleteMethod,
  handleGetMethod,
  handlePatchMethod,
  handlePostMethod,
} from '../../api-config/methods';

export function ListPaginatedPlanAndSubscription(
  searchTerm = '',
  pageNumber = 1,
  countryId = '',
  isEnabled = false
) {
  return handleGetMethod('/admin/saas/plans', {
    params: {
      search: searchTerm,
      'page[number]': pageNumber,
      'filter[country_id]': countryId,
      'filter[is_enabled]': isEnabled,
    },
  });
}

export function CreatePlanAndSubscription(data) {
  return handlePostMethod('/admin/saas/plans/', { data });
}

export function UpdatePlanAndSubscription(data, planId) {
  return handlePatchMethod(`/admin/saas/plans/${planId}`, { data });
}

export function GetPlanAndSubscriptionDetails(planId = '') {
  return handleGetMethod(`admin/saas/plans/${planId}`);
}

export function ToggleActivationPlanAndSubscription(data, id) {
  return handlePatchMethod(`/admin/saas/plans/${id}/actions/activation/`, { data });
}

export function DuplicatePlanAndSubscription(data, id) {
  return handlePostMethod(`/admin/saas/plans/${id}/duplicate`, { data });
}

export function DeletePlanAndSubscription(data, id) {
  return handleDeleteMethod(`/admin/saas/plans/${id}`, { data });
}

export function ListPaginatedAddOns(searchTerm = '', countryId = '') {
  return handleGetMethod('/admin/saas/credit-packs', {
    params: {
      search: searchTerm,
      'filter[country_id]': countryId,
    },
  });
}

export function ToggleActivationAddOns(data, id) {
  return handlePatchMethod(`/admin/saas/credit-packs/${id}/actions/activation`, { data });
}

export function DeleteAddOns(data, id) {
  return handleDeleteMethod(`/admin/saas/credit-packs/${id}`, { data });
}

export function AddCreditPack(data) {
  return handlePostMethod('/admin/saas/credit-packs', { data });
}

export function UpdateCreditPack(data, id) {
  return handlePatchMethod(`/admin/saas/credit-packs/${id}`, { data });
}

export function FeatureCatogoriesAll(id = '') {
  return handleGetMethod(`/admin/saas/feature-categories`, {
    params: {
      'filter[product_id]': id,
    },
  });
}

export function FeatureAll(id = '') {
  return handleGetMethod(`/admin/saas/product-features`, {
    params: {
      'filter[feature_category_id]': id,
    },
  });
}

// #############################################################
export const ListAllFeatureCategories = () => {
  return handleGetMethod('/auth/feature-categories');
};

export const GetCategoryByProductFeature = (categorieId) => {
  return handleGetMethod(`/auth/product-features/${categorieId}`);
};

export function GetAllPlanAndSubscription() {
  return handleGetMethod(`/auth/all-plans`);
}
