const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    customerId: { type: String, required: true, unique: true, index: true },
    walletBalance: { type: Number, required: true, default: 50000 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);
