const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    customerId: { type: String, required: true, index: true },
    flightId: { type: String, required: true, index: true },
    passengerName: { type: String, required: true },
    finalPrice: { type: Number, required: true },
    pnr: { type: String, required: true, unique: true, index: true },
    pdfPath: { type: String, default: null },
    bookedAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', BookingSchema);
