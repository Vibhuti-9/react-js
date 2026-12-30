import api from './api';
export const createOrder = (data) => api.post('/orders', data).then((res) => res.data);
export const getMyOrders = () => api.get('/orders/my').then((res) => res.data);
export const getOrder = (id) => api.get(`/orders/${id}`).then((res) => res.data);