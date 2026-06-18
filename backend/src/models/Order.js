const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderNo: { type: String, unique: true, index: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        qty: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
        purity: { type: String },
        weightGrams: { type: Number }
      }
    ],
    status: {
      type: String,
      enum: ['CREATED', 'PAID', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED'],
      default: 'CREATED'
    },
    gstRate: { type: Number, default: 0 },
    totals: {
      subtotal: { type: Number, default: 0 },
      gstAmount: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
      currency: { type: String, default: 'INR' }
    },
    delivery: {
      address: { type: String },
      deliveryStatus: { type: String, default: 'PENDING' }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);

