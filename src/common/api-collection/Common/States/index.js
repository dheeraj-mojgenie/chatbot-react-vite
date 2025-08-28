import { handleGetMethod } from '../../../api-config/methods';

export default function GetStates(countryId = 78) {
  return handleGetMethod('/admin/states', {
    params: {
      'filter[country_id]': countryId,
    },
  });
}
