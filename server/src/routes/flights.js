const express = require('express');
const Flight = require('../models/Flight');
const { effectivePrice } = require('../lib/pricing');

const router = express.Router();

// GET /api/flights?departure=City&arrival=City&sort=price|airline
router.get('/', async (req, res) => {
  try {
    const { departure, arrival, sort } = req.query;

    const filter = {};
    // Partial match (contains), case-insensitive
    if (departure) filter.departureCity = { $regex: departure, $options: 'i' };
    if (arrival) filter.arrivalCity = { $regex: arrival, $options: 'i' };

    let flights = await Flight.find(filter).limit(10).lean(false);
    const results = [];
    for (const f of flights) {
      const price = await effectivePrice(f);
      results.push({
        flightId: f.flightId,
        airline: f.airline,
        departureCity: f.departureCity,
        arrivalCity: f.arrivalCity,
        basePrice: f.basePrice,
        currentPrice: price,
        surged: f.surgeUntil && f.surgeUntil > new Date(),
        surgeUntil: f.surgeUntil,
      });
    }

    // Fallback: show top 10 if no matches
    if (results.length === 0) {
      flights = await Flight.find({}).limit(10).lean(false);
      for (const f of flights) {
        const price = await effectivePrice(f);
        results.push({
          flightId: f.flightId,
          airline: f.airline,
          departureCity: f.departureCity,
          arrivalCity: f.arrivalCity,
          basePrice: f.basePrice,
          currentPrice: price,
          surged: f.surgeUntil && f.surgeUntil > new Date(),
          surgeUntil: f.surgeUntil,
        });
      }
    }

    // Sort results
    if (sort === 'price') {
      results.sort((a, b) => a.currentPrice - b.currentPrice);
    } else if (sort === 'airline') {
      results.sort((a, b) => a.airline.localeCompare(b.airline));
    }

    res.json({ count: results.length, flights: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch flights' });
  }
});

module.exports = router;
