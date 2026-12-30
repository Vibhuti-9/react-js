const User = require('../models/User');
exports.profile = async (req, res) => res.json(req.user);
exports.updateProfile = async (req, res) => {
  const allowed = ['name', 'phone', 'avatar', 'addresses'];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  res.json(await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true }));
};