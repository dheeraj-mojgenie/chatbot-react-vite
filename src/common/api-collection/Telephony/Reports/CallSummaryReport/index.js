import { handleGetMethod } from '../../../../api-config/methods';

export function ListCallByStatus(filter = '', type = '', period = '') {
  return handleGetMethod('/telephony/admin/telephony-call-by-status-reports', {
    params: {
      filter: filter,
      type,
      period,
    },
  });
}

export function ListChartIncomingCallsbyStatus(
  search = '',
  period = 'custom',
  dateRange = '2024-01-01,2025-01-31',
  perPage = '10',
  page = 1
) {
  return handleGetMethod('/admin/incoming-call-report', {
    params: {
      search,
      period: period,
      'filter[date_range]': dateRange,
      per_page: perPage,
      page: page,
    },
  });
}

export function ListChartOutgoingCallsbyStatus(
  search = '',
  period = 'custom',
  dateRange = '2024-01-01,2025-01-31',
  perPage = '10',
  page = 1,
  status = 'failed'
) {
  return handleGetMethod('/admin/outgoing-call-report', {
    params: {
      search,
      period: period,
      'filter[date_range]': dateRange,
      per_page: perPage,
      'filter[status]': status,
      page: page,
    },
  });
}

export function ListTransferedCallByStatus(filter = '', type = '', period = '') {
  return handleGetMethod('/telephony/admin/telephony-transfered-calls-by-status-reports', {
    params: {
      filter: filter,
      type,
      period,
    },
  });
}

export function ListCallByQueueStatus(period = 'weekly') {
  return handleGetMethod('/telephony/admin/telephony-calls-by-queue-reports', {
    params: {
      period,
    },
  });
}

export function ListCallsByDuration(type = '', period = 'weekly') {
  return handleGetMethod('/telephony/admin/telephony-calls-by-duration-reports', {
    params: {
      type,
      period,
    },
  });
}

export function ListCallsByWaitingTime(type = '', period = 'weekly') {
  return handleGetMethod('/telephony/admin/telephony-calls-by-waiting-time-reports', {
    params: {
      type,
      period,
    },
  });
}
