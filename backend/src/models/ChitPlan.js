const mongoose = require('mongoose');

const chitPlanSchema = new mongoose.Schema(
  {
    planNo: { type: String, unique: true, index: true },
    name: { type: String },
    totalMembers: { type: Number },
    monthlyAmount: { type: Number, required: true },
    startDate: { type: Date },
    durationMonths: { type: Number },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Customer' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('ChitPlan', chitPlanSchema);

