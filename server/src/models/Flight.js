const mongoose = require('mongoose');

const FlightSchema = new mongoose.Schema(
  {
    flightId: { type: String, required: true, unique: true, index: true },
    airline: { type: String, required: true },
    departureCity: { type: String, required: true, index: true },
    arrivalCity: { type: String, required: true, index: true },
    basePrice: { type: Number, required: true, min: 2000, max: 3000 },
    surgeUntil: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Flight', FlightSchema);
