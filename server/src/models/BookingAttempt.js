const mongoose = require('mongoose');

const BookingAttemptSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    flightId: { type: String, required: true, index: true },
    attemptedAt: { type: Date, required: true, default: Date.now, index: true },
  },
  { timestamps: true }
);

BookingAttemptSchema.index({ userId: 1, flightId: 1, attemptedAt: -1 });

module.exports = mongoose.model('BookingAttempt', BookingAttemptSchema);
