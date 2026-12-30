const stripe = require('../config/stripe');

exports.createPaymentIntent = async (amount, metadata = {}) => {
  if (!stripe) throw new Error('Stripe is not configured');
  return stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: 'inr',
    automatic_payment_methods: { enabled: true },
    metadata,
  });
};