const mongoose = require('mongoose');

module.exports = mongoose.model('Coupon', new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true, trim: true },
  discountType: { type: String, enum: ['percent', 'fixed'], required: true },
  discountValue: { type: Number, required: true, min: 0 },
  minOrder: { type: Number, default: 0 },
  expiryDate: Date,
  isActive: { type: Boolean, default: true },
}, { timestamps: true }));