const Coupon = require('../models/Coupon');
exports.validateCoupon = async (req, res) => {
  const coupon = await Coupon.findOne({ code: String(req.params.code).toUpperCase(), isActive: true });
  if (!coupon || (coupon.expiryDate && coupon.expiryDate < new Date())) return res.status(404).json({ message: 'Invalid coupon' });
  res.json(coupon);
};
exports.listCoupons = async (req, res) => res.json(await Coupon.find());
exports.createCoupon = async (req, res) => res.status(201).json(await Coupon.create(req.body));