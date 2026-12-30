import api from './api';
export const createPaymentIntent = (amount) =>
  api.post('/payments/create-payment-intent', { amount }).then((res) => res.data);