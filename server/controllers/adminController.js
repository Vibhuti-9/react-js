const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
exports.dashboard = async (req, res) => {
  const [users, products, orders] = await Promise.all([User.countDocuments(), Product.countDocuments(), Order.countDocuments()]);
  const revenue = await Order.aggregate([{ $match: { paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$total' } } }]);
  res.json({ users, products, orders, revenue: revenue[0]?.total || 0 });
};
exports.users = async (req, res) => res.json(await User.find().select('-password'));
exports.orders = async (req, res) => res.json(await Order.find().populate('user', 'name email').sort('-createdAt'));
exports.updateOrder = async (req, res) => res.json(await Order.findByIdAndUpdate(req.params.id, req.body, { new: true }));