// models/Premium.js
const mongoose = require("mongoose");

const PremiumSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['monthly', 'yearly',],
  },
  price: Number,
  durationInDays: Number,
  features: {
    fullMovieAccess: Boolean,
    adFree: Boolean,
    hdStreaming: Boolean,
    earlyAccess: Boolean,
    downloadsAllowed: Boolean,
    maxDevices: Number,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Premium", PremiumSchema);
