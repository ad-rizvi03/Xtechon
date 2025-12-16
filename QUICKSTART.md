# 🚀 Quick Start Guide

## Prerequisites Installed? ✅
- [x] Node.js 18+
- [x] MongoDB running locally
- [x] Git

---

## Option 1: Local Development (Traditional)

### Terminal 1: MongoDB
```powershell
& "C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe" --dbpath=C:\data\db
```
Keep this running ⏸️

### Terminal 2: Backend
```powershell
cd server
Copy-Item .env.example .env
npm install
npm run seed
npm run dev
```
Backend ready at http://localhost:5000 ✅

### Terminal 3: Frontend
```powershell
cd client
npm install
npm run dev
```
Frontend ready at http://localhost:5173 ✅

**Open http://localhost:5173 in browser** 🌐

---

## Option 2: Docker (Easiest)

### One Command to Rule Them All:
```powershell
docker-compose up -d
```

**That's it!** 🎉

Access:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- MongoDB: localhost:27017

View logs:
```powershell
docker-compose logs -f
```

Stop everything:
```powershell
docker-compose down
```

---

## First Time Setup (After Starting)

1. **Open http://localhost:5173**
2. **Click "Login"** in the top-right
3. **Click "Don't have an account? Register"**
4. **Fill in:**
   - Name: John Doe
   - Email: john@test.com
   - Password: password123
5. **Click "Register"**

You're in! 🎊

---

## Try These Features

### 1️⃣ Search Flights
- Use city filters: Delhi, Mumbai, Bengaluru, Chennai, etc.
- Try sorting by Price or Airline

### 2️⃣ Trigger Surge Pricing
1. Book the same flight
2. Click "Book" → Enter name → Confirm
3. Repeat 2 more times (total 3 bookings)
4. See the price increase by 10%
5. Watch the **real-time countdown** ⏱️

### 3️⃣ Check Wallet
- Click "Wallet" tab
- See your balance (starts at ₹50,000)
- Decreases after each booking

### 4️⃣ View Booking History
- Click "History" tab
- See all your bookings
- Click "Download Ticket" for PDF 📄

---

## Troubleshooting

### Can't connect to backend?
```powershell
# Check if MongoDB is running
Get-Process mongod

# Check backend logs
cd server
npm run dev
```

### Frontend errors?
```powershell
# Clear cache and reinstall
cd client
Remove-Item node_modules -Recurse -Force
npm install
npm run dev
```

### Docker issues?
```powershell
# Rebuild everything
docker-compose down
docker-compose up -d --build
```

---

## Testing Checklist

- [ ] Register a new account
- [ ] Login with credentials
- [ ] Search flights (no filters)
- [ ] Search flights with city filter
- [ ] Sort by price
- [ ] Sort by airline
- [ ] Book a flight
- [ ] Book same flight 3 times (trigger surge)
- [ ] See real-time countdown
- [ ] Check wallet balance
- [ ] View booking history
- [ ] Download a ticket PDF
- [ ] Logout
- [ ] Login again

---

## What You'll See

### After Registration:
```
✅ JWT token saved
✅ Wallet created with ₹50,000
✅ Redirected to Search page
✅ "Hi, [your name]" in header
```

### After 3 Bookings on Same Flight:
```
⚠️ Surge pricing active!
⏱️ Resets in 9m 45s
💰 Price: ₹2,200 → ₹2,420 (+10%)
```

### Booking History:
```
Flight: Air India • AI100 • PNR: XYZ123ABC
Route: Delhi → Mumbai
Passenger: John Doe
Paid: ₹2,200
Date: 2025-12-16 20:30
[Download Ticket] 📄
```

---

## Default Test Credentials

You can use these if you don't want to register:

**Email**: demo@xtechon.com  
**Password**: demo123

*(Create this user by registering first)*

---

## API Quick Reference

```bash
# Health check
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"pass123","name":"Test User"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"pass123"}'

# Get flights
curl http://localhost:5000/api/flights?sort=price

# Book flight
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"customerId":"user-id","flightId":"AI100","passengerName":"John"}'
```

---

## Next: Deploy to Cloud

See [DEPLOYMENT.md](DEPLOYMENT.md) for:
- Railway (easiest)
- Render
- Vercel
- Heroku
- Docker production

---

## Need Help?

1. Check [README.md](README.md) for detailed docs
2. See [ENHANCEMENTS.md](ENHANCEMENTS.md) for feature details
3. Review [DEPLOYMENT.md](DEPLOYMENT.md) for production

---

## Project Structure Recap

```
xtechon/
├── server/          👈 Backend API
│   ├── src/
│   │   ├── models/   (Flight, Booking, Auth, User)
│   │   ├── routes/   (flights, bookings, wallet, auth)
│   │   └── lib/      (pricing, PDF, auth)
│   └── scripts/seed.js (12 sample flights)
│
├── client/          👈 React Frontend
│   └── src/
│       ├── pages/    (Search, Wallet, History, Login)
│       └── lib/      (API, auth context)
│
├── docker-compose.yml   👈 One-command setup
└── README.md            👈 Full documentation
```

---

## Happy Coding! 🎉

You now have a complete, production-ready flight booking system with:
- ✅ Authentication
- ✅ Dynamic pricing
- ✅ Real-time updates
- ✅ PDF tickets
- ✅ Docker support
- ✅ Cloud deployment ready

**Build something amazing!** 🚀
