const dayjs = require('dayjs');
const Flight = require('../models/Flight');
const BookingAttempt = require('../models/BookingAttempt');

const SURGE_PERCENT = 0.10; // 10%
const ATTEMPT_WINDOW_MINUTES = 5;
const SURGE_DURATION_MINUTES = 10;

async function recordAttemptAndMaybeSurge({ userId, flightId }) {
  const now = dayjs();
  const windowStart = now.subtract(ATTEMPT_WINDOW_MINUTES, 'minute').toDate();

  await BookingAttempt.create({ userId, flightId, attemptedAt: now.toDate() });

  const attemptsCount = await BookingAttempt.countDocuments({
    userId,
    flightId,
    attemptedAt: { $gte: windowStart },
  });

  let surged = false;
  const flight = await Flight.findOne({ flightId });
  if (!flight) return { surged: false, flight: null };

  const currentlySurged = flight.surgeUntil && dayjs(flight.surgeUntil).isAfter(now);

  if (attemptsCount >= 3 && !currentlySurged) {
    const surgeUntil = now.add(SURGE_DURATION_MINUTES, 'minute').toDate();
    flight.surgeUntil = surgeUntil;
    await flight.save();
    surged = true;
  }

  return { surged, flight };
}

async function effectivePrice(flight) {
  const now = dayjs();
  if (flight.surgeUntil) {
    if (dayjs(flight.surgeUntil).isAfter(now)) {
      return Math.round(flight.basePrice * (1 + SURGE_PERCENT));
    }
    // Reset expired surge to keep DB clean
    flight.surgeUntil = null;
    await flight.save();
  }
  return flight.basePrice;
}

module.exports = { recordAttemptAndMaybeSurge, effectivePrice };
