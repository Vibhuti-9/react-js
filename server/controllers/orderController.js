const Order = require('../models/Order');
const { createOrder } = require('../services/orderService');
exports.create = async (req, res) => res.status(201).json(await createOrder(req.user._id, req.body));
exports.myOrders = async (req, res) => res.json(await Order.find({ user: req.user._id }).sort('-createdAt'));
exports.getOrder = async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id }).populate('items.product');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};