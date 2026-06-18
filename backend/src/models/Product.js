const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    sku: { type: String, index: true },
    imageUrl: { type: String },
    description: { type: String },
    weightGrams: { type: Number },
    purity: { type: String },
    stockQty: { type: Number, default: 0 },
    lowStockThreshold: { type: Number, default: 0 },
    unitPrice: { type: Number, default: 0 },
    currency: { type: String, default: 'INR' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);

