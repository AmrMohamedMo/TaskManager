import { http } from './http.js';

export const authApi = {
  me: () => http.get('/auth/me').then((res) => res.data.data.user),
  login: (body) => http.post('/auth/login', body).then((res) => res.data.data.user),
  register: (body) => http.post('/auth/register', body).then((res) => res.data.data.user),
  logout: () => http.post('/auth/logout'),
};
