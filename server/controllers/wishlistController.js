const Wishlist = require('../models/Wishlist');
exports.getWishlist = async (req, res) => {
  const list = await Wishlist.findOne({ user: req.user._id }).populate('products');
  res.json(list || { user: req.user._id, products: [] });
};
exports.updateWishlist = async (req, res) => {
  const list = await Wishlist.findOneAndUpdate(
    { user: req.user._id }, { products: req.body.products }, { new: true, upsert: true }
  ).populate('products');
  res.json(list);
};