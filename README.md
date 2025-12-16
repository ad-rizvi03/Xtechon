# XTechon – Flight Booking System (Full‑Stack)

This project implements a database‑backed flight search and booking system with dynamic pricing, wallet deductions, PDF ticket generation, and booking history.

## Tech Stack
- Backend: Node.js (Express), MongoDB (Mongoose), PDFKit
- Frontend: React (Vite), TailwindCSS

## Features
- **Authentication**: JWT-based register/login with protected routes
- **Flight search**: returns up to 10 flights from MongoDB with optional city filters and sorting (price/airline)
- **Dynamic pricing**: 10% surge if a user attempts to book the same flight 3 times within 5 minutes; auto‑reset after 10 minutes
- **Real-time surge countdown**: auto-refreshing countdown timer in the UI
- **Wallet**: default ₹50,000 per user; deducted on successful booking with validations
- **Ticket PDF**: generated per booking with passenger, airline, route, final price, timestamp, and unique PNR
- **Booking history**: shows flight details, amount paid, date, PNR, and re‑download button
- **Docker support**: Full Docker Compose setup for easy deployment
- **Cloud-ready**: Deployment configs for Railway, Render, and Vercel

## Prerequisites
- Node.js 18+
- MongoDB running locally (or update connection string)

## Setup & Run

1) Backend
```powershell
cd server
Copy-Item .env.example .env
npm install
npm run seed
npm run dev
```
- API base: `http://localhost:5000`
- Health: `GET /api/health`

2) Frontend
```powershell
cd ../client
npm install
# Point the client to the backend (adjust if different):
$env:VITE_API_URL = "http://localhost:5000"
npm run dev
```
- App: `http://localhost:5173`

## API Overview
- `POST /api/auth/register` – body: `{ email, password, name }` → returns JWT token
- `POST /api/auth/login` – body: `{ email, password }` → returns JWT token
- `GET /api/flights?departure=Delhi&arrival=Mumbai&sort=price` – returns up to 10 flights with `currentPrice` (sort: `price` or `airline`)
- `GET /api/wallet/:customerId` – create/fetch a wallet (₹50,000 default)
- `POST /api/bookings` – body: `{ customerId, flightId, passengerName }`; creates booking, deducts wallet, generates ticket
- `GET /api/bookings?customerId=<id>` – booking history with flight details
- `GET /api/bookings/:id/ticket` – stream/download the PDF ticket

## Docker Deployment

Run the entire stack with Docker Compose:

```powershell
docker-compose up -d
```

Services:
- MongoDB: `localhost:27017`
- Backend: `localhost:5000`
- Frontend: `localhost:5173`

Stop services:
```powershell
docker-compose down
```

## Cloud Deployment

### Railway
1. Create a new project on [Railway](https://railway.app)
2. Add MongoDB plugin
3. Connect your GitHub repo
4. Set environment variables: `MONGO_URI`, `JWT_SECRET`
5. Deploy backend service

### Render
1. Create a new Web Service on [Render](https://render.com)
2. Connect your repo
3. Use `render.yaml` for auto-config
4. Add MongoDB Atlas connection string
5. Deploy

### Vercel (Frontend)
1. Import project on [Vercel](https://vercel.com)
2. Set build command: `cd client && npm install && npm run build`
3. Set output directory: `client/dist`
4. Add env variable: `VITE_API_URL=<your-backend-url>`

## Notes
- **Authentication**: Users must register/login before accessing flights. JWT token is stored in localStorage.
- Tickets are saved under `server/tickets` and served via `/tickets/<PNR>.pdf` and `/api/bookings/:id/ticket`.
- CORS is enabled for ease of local development.
- Real-time countdown refreshes every second to show accurate surge expiry time.

## Project Structure
```
xtechon/
├── server/           # Express backend
│   ├── src/
│   │   ├── models/   # Mongoose schemas
│   │   ├── routes/   # API routes
│   │   ├── lib/      # Auth, pricing, PDF utils
│   │   └── index.js
│   ├── scripts/seed.js
│   ├── Dockerfile
│   └── package.json
├── client/           # React frontend
│   ├── src/
│   │   ├── pages/    # Search, Wallet, History, Login
│   │   ├── lib/      # API, auth context
│   │   └── main.jsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── railway.toml
├── render.yaml
├── vercel.json
└── README.md
```

## Implemented Enhancements ✅
- ✅ JWT authentication (register/login) with protected routes
- ✅ Flight sorting by price and airline
- ✅ Real-time surge countdown auto-refresh (updates every second)
- ✅ Docker Compose setup (MongoDB + backend + frontend)
- ✅ Deployment configs for Railway, Render, and Vercel

## Demo Usage
1. **Register** a new account or **Login**
2. **Search flights** with optional city filters and sorting
3. **Book a flight** 3 times within 5 minutes to trigger surge pricing
4. Watch the **real-time countdown** for surge expiry
5. Check **Wallet** to see deducted balance
6. View **Booking History** and download PDF tickets