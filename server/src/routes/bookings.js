const path = require('path');
const fs = require('fs');
const express = require('express');
const { nanoid } = require('nanoid');
const Flight = require('../models/Flight');
const Booking = require('../models/Booking');
const User = require('../models/User');
const { recordAttemptAndMaybeSurge, effectivePrice } = require('../lib/pricing');
const { generateTicketPDF } = require('../lib/pdf');

const router = express.Router();

// POST /api/bookings
// body: { customerId, flightId, passengerName }
router.post('/', async (req, res) => {
  try {
    const { customerId, flightId, passengerName } = req.body || {};
    if (!customerId || !flightId || !passengerName) {
      return res.status(400).json({ error: 'customerId, flightId and passengerName are required' });
    }

    const flight = await Flight.findOne({ flightId });
    if (!flight) return res.status(404).json({ error: 'Flight not found' });

    // Record attempt and maybe trigger surge
    await recordAttemptAndMaybeSurge({ userId: customerId, flightId });

    // Compute final price
    const price = await effectivePrice(flight);

    // Get or create user wallet
    let user = await User.findOne({ customerId });
    if (!user) user = await User.create({ customerId });

    if (user.walletBalance < price) {
      return res.status(400).json({ error: 'Insufficient wallet balance' });
    }

    // Deduct and persist
    user.walletBalance -= price;
    await user.save();

    // Create booking
    const pnr = nanoid(10).toUpperCase();
    const booking = await Booking.create({
      customerId,
      flightId,
      passengerName,
      finalPrice: price,
      pnr,
      bookedAt: new Date(),
    });

    // Generate PDF
    const ticketsDir = path.join(__dirname, '..', '..', 'tickets');
    const pdfPath = await generateTicketPDF({ booking, flight, outDir: ticketsDir });
    booking.pdfPath = pdfPath;
    await booking.save();

    const filename = path.basename(pdfPath);
    const downloadUrl = `/tickets/${filename}`;

    res.status(201).json({
      booking: {
        id: booking._id,
        pnr: booking.pnr,
        customerId: booking.customerId,
        flightId: booking.flightId,
        passengerName: booking.passengerName,
        finalPrice: booking.finalPrice,
        bookedAt: booking.bookedAt,
        downloadUrl,
      },
      wallet: { customerId: user.customerId, walletBalance: user.walletBalance },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// GET /api/bookings?customerId=XYZ
router.get('/', async (req, res) => {
  try {
    const { customerId } = req.query;
    if (!customerId) return res.status(400).json({ error: 'customerId is required' });

    const bookings = await Booking.find({ customerId }).sort({ bookedAt: -1 }).lean();

    // Attach flight details for each booking
    const flightIds = [...new Set(bookings.map(b => b.flightId))];
    const flights = await Flight.find({ flightId: { $in: flightIds } }).lean();
    const flightMap = new Map(flights.map(f => [f.flightId, f]));

    const enriched = bookings.map(b => ({
      ...b,
      flight: flightMap.get(b.flightId) ? {
        flightId: flightMap.get(b.flightId).flightId,
        airline: flightMap.get(b.flightId).airline,
        departureCity: flightMap.get(b.flightId).departureCity,
        arrivalCity: flightMap.get(b.flightId).arrivalCity,
      } : null,
      ticketUrl: `/api/bookings/${b._id}/ticket`,
    }));

    res.json({ count: enriched.length, bookings: enriched });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch booking history' });
  }
});

// GET /api/bookings/:id/ticket -> stream PDF
router.get('/:id/ticket', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking || !booking.pdfPath || !fs.existsSync(booking.pdfPath)) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    const filename = path.basename(booking.pdfPath) || `ticket-${booking.pnr || booking._id}.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    // Force file download in browser
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    fs.createReadStream(booking.pdfPath).pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to serve ticket' });
  }
});

module.exports = router;
