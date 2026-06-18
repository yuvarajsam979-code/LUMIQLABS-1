const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNo: { type: String, unique: true, index: true },
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        qty: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
        weightGrams: { type: Number },
        purity: { type: String }
      }
    ],
    gstRate: { type: Number, default: 0 },
    totals: {
      subtotal: { type: Number, default: 0 },
      gstAmount: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
      currency: { type: String, default: 'INR' }
    },
    pdfUrl: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Invoice', invoiceSchema);

