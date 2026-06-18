const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    referenceType: { type: String, enum: ['ORDER', 'SUPPLIER', 'CHIT'] },
    referenceId: { type: String },
    amount: { type: Number, required: true },
    method: { type: String, enum: ['CASH', 'UPI', 'CARD', 'BANK_TRANSFER'], default: 'CASH' },
    note: { type: String },
    receivedByUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);

