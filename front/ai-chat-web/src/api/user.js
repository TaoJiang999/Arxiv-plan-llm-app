import request from '../utils/request';

export const register = (username, password, email) => {
  return request.post('/api/user/register', { username, password, email });
};

export const login = (username, password) => {
  return request.post('/api/user/login', { username, password });
};

export const logout = () => {
  return request.post('/api/user/logout');
};

export const resetPassword = (email, newPassword) => {
  return request.post('/api/user/reset-password', { email, newPassword });
};
