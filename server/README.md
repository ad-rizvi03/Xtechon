# XTechon Flight Booking Backend (MongoDB)

This is the backend for the Flight Booking System using Node.js, Express, and MongoDB (Mongoose).

## Features
- Flight search (returns up to 10 DB flights; optional city filters)
- Dynamic pricing: 10% surge after 3 booking attempts by the same user within 5 minutes; resets after 10 minutes
- Wallet: default balance ₹50,000; deducts on successful booking with validation
- Booking: generates a PDF ticket with passenger, airline, flight ID, route, price, date, and PNR
- Booking history and ticket re-download

## Prerequisites
- Node.js 18+
- MongoDB running locally (or provide a connection string in `.env`)

## Setup

1. Copy environment file and adjust if needed:
```bash
cp .env.example .env
```

2. Install dependencies:
```bash
npm install
```

3. Seed flights (12 flights):
```bash
npm run seed
```

4. Start the server:
```bash
npm run dev
```

Server runs on `http://localhost:5000` by default.

## API

- `GET /api/health` – Service health
- `GET /api/flights?departure=Delhi&arrival=Mumbai` – List up to 10 flights (DB-backed)
- `GET /api/wallet/:customerId` – Fetch or auto-create wallet (₹50,000 default)
- `POST /api/bookings` – Create booking and generate PDF
  - Body: `{ "customerId": "u1", "flightId": "AI100", "passengerName": "John Doe" }`
- `GET /api/bookings?customerId=u1` – Booking history
- `GET /api/bookings/:id/ticket` – Stream the PDF ticket
- Static ticket URL: `/tickets/<PNR>.pdf`

## Notes
- Surge is triggered per user+flight attempt count, but the price is applied per flight while `surgeUntil` is active (resets automatically after 10 minutes).
- Wallet is per `customerId`. If missing, it is created with ₹50,000 on first access.
- Tickets are stored in the `tickets/` folder.

## Project Structure
```
server/
  src/
    models/
    routes/
    lib/
    db.js
    index.js
  scripts/seed.js
  tickets/ (created on demand)
  package.json
  .env.example
```

## Development Tips
- Use `Thunder Client`/`REST Client` VS Code extensions or Postman to test endpoints.
- For Windows, ensure MongoDB service is running or update `MONGO_URI`.