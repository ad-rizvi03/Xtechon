require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('../src/db');
const Flight = require('../src/models/Flight');

const airlines = ['Air India', 'IndiGo', 'Vistara', 'SpiceJet', 'Go First'];
let cities = [
  ['Delhi', 'Mumbai'],
  ['Delhi', 'Bengaluru'],
  ['Mumbai', 'Chennai'],
  ['Kolkata', 'Delhi'],
  ['Hyderabad', 'Pune'],
  ['Bengaluru', 'Jaipur'],
  ['Chennai', 'Kolkata'],
  ['Pune', 'Delhi'],
  ['Ahmedabad', 'Mumbai'],
  ['Lucknow', 'Hyderabad'],
  ['Goa', 'Bengaluru'],
  ['Chandigarh', 'Delhi'],
];

// Ensure Delhi ↔ Chennai routes exist
cities = [
  ...cities,
  ['Delhi', 'Chennai'],
  ['Chennai', 'Delhi'],
];

function randomBasePrice() {
  return Math.floor(2000 + Math.random() * 1001); // 2000-3000
}

function makeFlightId(idx) {
  const prefixes = ['AI', '6E', 'UK', 'SG', 'G8'];
  const p = prefixes[idx % prefixes.length];
  return `${p}${100 + idx}`;
}

async function run() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/xtechon_flight';
  await connectDB(mongoUri);
  console.log('Connected to MongoDB');

  // Idempotent upsert per (airline + route). Keep flightId constant per index for stability.
  let insertedOrUpdated = 0;
  for (let idx = 0; idx < cities.length; idx++) {
    const [from, to] = cities[idx];
    const doc = {
      flightId: makeFlightId(idx),
      airline: airlines[idx % airlines.length],
      departureCity: from,
      arrivalCity: to,
      basePrice: randomBasePrice(),
    };
    const res = await Flight.updateOne(
      { airline: doc.airline, departureCity: doc.departureCity, arrivalCity: doc.arrivalCity },
      { $setOnInsert: doc },
      { upsert: true }
    );
    if (res.upsertedCount && res.upsertedCount > 0) insertedOrUpdated++;
  }
  console.log(`Ensured ${cities.length} routes. Inserted ${insertedOrUpdated} new flights.`);
  await mongoose.connection.close();
}

run().catch(async (err) => {
  console.error(err);
  try { await mongoose.connection.close(); } catch {}
  process.exit(1);
});
