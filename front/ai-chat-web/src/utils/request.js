import axios from 'axios';
import config from '../config';

const request = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: 30000,
});

request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

request.interceptors.response.use(
  (response) => {
    const { code, data, msg } = response.data;
    if (code === 1) {
      return data;
    }
    throw new Error(msg || 'Request failed');
  },
  (error) => {
    throw new Error(error.response?.data?.msg || error.message || 'Network error');
  }
);

export default request;
