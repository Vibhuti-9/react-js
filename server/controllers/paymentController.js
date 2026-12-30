const { createPaymentIntent } = require('../services/stripeService');
exports.createIntent = async (req, res) => {
  const paymentIntent = await createPaymentIntent(req.body.amount, { userId: String(req.user._id) });
  res.json({ clientSecret: paymentIntent.client_secret });
};