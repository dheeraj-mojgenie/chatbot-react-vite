import { handleGetMethod, handlePatchMethod } from '../../../../api-config/methods';

export function ListPaginatedCallReports(search = '', page = 1, favorite = '') {
  return handleGetMethod('/admin/reports', {
    params: {
      search,
      page,
      favorite,
    },
  });
}

export function ToggleFavoriteCallReport(id = '', data) {
  return handlePatchMethod(`/admin/reports/${id}/actions/toggle-favourite`, { data });
}

export function ListPaginatedCombinedReport(
  search = '',
  type = 'all',
  dateRange = '2024-01-01,2025-01-1',
  period = 'custom',
  perPage = 10,
  page = 1
) {
  return handleGetMethod('/admin/combined-report', {
    params: {
      search,
      type: type,
      'filter[date_range]': dateRange,
      period: period,
      per_page: perPage,
      page,
    },
  });
}

export function ListAverageWaitingTimeReport(
  search = '',
  type = 'all',
  dateRange = '2024-01-01,2025-01-1',
  period = 'custom',
  perPage = 10,
  page = 1
) {
  return handleGetMethod('/admin/average-waiting-time-report', {
    params: {
      search,
      type: type,
      'filter[date_range]': dateRange,
      period: period,
      per_page: perPage,
      page,
    },
  });
}
