import api from './api';

export const login = (data) => api.post('/auth/login', data).then((res) => res.data);
export const register = (data) => api.post('/auth/register', data).then((res) => res.data);
export const getProfile = () => api.get('/users/profile').then((res) => res.data);