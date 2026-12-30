const mongoose = require('mongoose');

module.exports = mongoose.model('InventoryLog', new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  change: { type: Number, required: true },
  reason: { type: String, default: 'adjustment' },
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true }));