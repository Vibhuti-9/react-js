const Category = require('../models/Category');
exports.getCategories = async (req, res) => res.json(await Category.find({ isActive: true }));
exports.createCategory = async (req, res) => res.status(201).json(await Category.create(req.body));
exports.updateCategory = async (req, res) => res.json(await Category.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.deleteCategory = async (req, res) => { await Category.findByIdAndDelete(req.params.id); res.json({ message: 'Category deleted' }); };