const Review = require('../models/Review');
exports.getReviews = async (req, res) => res.json(await Review.find({ product: req.params.productId }).populate('user', 'name'));
exports.createReview = async (req, res) => res.status(201).json(await Review.create({ ...req.body, product: req.params.productId, user: req.user._id }));