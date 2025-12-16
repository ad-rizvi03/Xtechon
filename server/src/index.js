require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectDB } = require('./db');

const authRouter = require('./routes/auth');
const flightsRouter = require('./routes/flights');
const bookingsRouter = require('./routes/bookings');
const walletRouter = require('./routes/wallet');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'flight-backend' });
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/flights', flightsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/wallet', walletRouter);

// Serve tickets directory for PDF downloads
const ticketsDir = path.join(__dirname, '..', 'tickets');
app.use('/tickets', express.static(ticketsDir));

const PORT = process.env.PORT || 5000;

async function start() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/xtechon_flight';
  try {
    await connectDB(mongoUri);
    console.log('MongoDB connected');
      app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server listening on http://localhost:${PORT}`);
        console.log(`Health check: http://localhost:${PORT}/api/health`);
      });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
