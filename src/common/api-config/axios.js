/* eslint-disable no-unused-vars */
/* eslint-disable prefer-arrow-callback */
/* eslint-disable func-names */
import axios from 'axios';
import { clearLocalStorage, getToken } from '../helpers/utils';

// const pathname = window.location?.pathname.split('/');
const token = getToken();

// if (!token) {
//   console.warn('No token found in storage!');
// }

const apiBaseUrl = window.location.hostname.replace('app.', '');

const api = axios.create({
  baseURL: `https://${apiBaseUrl}/v1`,
  headers: {
    Authorization: token ? `Bearer ${token}` : '',
    Accept: 'application/json',
  },
});

// api.interceptors.request.use(
//   function (config) {
//     // Modify the request config here if needed
//     // setCustomDataToLS('lastRequestedAt', userDetails?.data);
//     return config;
//   },
//   function (error) {
//     // Handle request error
//     return Promise.reject(error);
//   }
// );

// api.interceptors.response.use(
//   function (response) {
//     // Modify the response data here if needed
//     return response;
//   },
//   async function (error) {
//     // alert(error?.message);
//     // Handle response error

//     // Signout the user if Unauthenticated
//     if (error?.response?.status === 401) {
//       // await clearLocalStorage().then(() => {
//       //   // window.location.reload();
//       // });
//     }
//     return Promise.reject(error);
//   }
// );

export default api;
