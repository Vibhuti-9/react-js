const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  const filter = req.query.category ? { category: req.query.category } : {};
  if (req.query.search) filter.name = { $regex: req.query.search, $options: 'i' };
  const products = await Product.find(filter).populate('category brand');
  res.json(products);
};
exports.getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category brand');
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};
exports.createProduct = async (req, res) => res.status(201).json(await Product.create(req.body));
exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
};