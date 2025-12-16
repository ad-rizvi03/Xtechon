# Deployment Guide

## Local Development with Docker

### Prerequisites
- Docker Desktop installed and running

### Quick Start
```powershell
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild after code changes
docker-compose up -d --build
```

Access:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- MongoDB: localhost:27017

---

## Railway Deployment (Recommended)

### Backend + MongoDB

1. **Create Railway Account**: [railway.app](https://railway.app)

2. **Create New Project**
   - Click "New Project"
   - Select "Provision MongoDB"
   - Note the connection string

3. **Add Backend Service**
   - Click "+ New"
   - Select "GitHub Repo"
   - Connect your repository
   - Select root directory

4. **Configure Environment Variables**
   ```
   MONGO_URI=<mongodb-connection-string-from-railway>
   JWT_SECRET=<random-32-char-string>
   PORT=5000
   ```

5. **Configure Build**
   - Root Directory: `/server`
   - Build Command: `npm install`
   - Start Command: `npm run seed && npm start`

6. **Deploy**: Railway auto-deploys on push

7. **Get Backend URL**: Copy the generated URL (e.g., `https://xtechon-backend.railway.app`)

### Frontend on Vercel

1. **Create Vercel Account**: [vercel.com](https://vercel.com)

2. **Import Project**
   - Click "New Project"
   - Import from GitHub
   - Select your repository

3. **Configure Build Settings**
   - Framework Preset: Vite
   - Root Directory: `client`
   - Build Command: `npm install && npm run build`
   - Output Directory: `dist`

4. **Environment Variables**
   ```
   VITE_API_URL=<your-railway-backend-url>
   ```

5. **Deploy**: Vercel auto-deploys on push

---

## Render Deployment

### Backend Service

1. **Create Render Account**: [render.com](https://render.com)

2. **Create Web Service**
   - Click "New +" → "Web Service"
   - Connect GitHub repository
   - Name: `xtechon-backend`

3. **Configure Service**
   - Environment: Node
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && npm run seed && npm start`

4. **Environment Variables**
   ```
   MONGO_URI=<mongodb-atlas-connection-string>
   JWT_SECRET=<random-secret>
   PORT=5000
   ```

5. **MongoDB Setup**
   - Create free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Whitelist Render IPs: `0.0.0.0/0`
   - Copy connection string

### Frontend (Static Site)

1. **Create Static Site**
   - Click "New +" → "Static Site"
   - Connect repository
   - Root Directory: `client`

2. **Build Settings**
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`

3. **Environment Variables**
   ```
   VITE_API_URL=<render-backend-url>
   ```

---

## Heroku Deployment

### Backend

1. **Install Heroku CLI**
   ```powershell
   npm install -g heroku
   heroku login
   ```

2. **Create App**
   ```powershell
   cd server
   heroku create xtechon-backend
   ```

3. **Add MongoDB**
   ```powershell
   heroku addons:create mongolab:sandbox
   ```

4. **Set Environment**
   ```powershell
   heroku config:set JWT_SECRET=your-secret-key
   ```

5. **Deploy**
   ```powershell
   git subtree push --prefix server heroku main
   ```

---

## Production Checklist

### Security
- [ ] Change `JWT_SECRET` to random 32+ character string
- [ ] Enable MongoDB authentication
- [ ] Set up CORS whitelist (remove `*` in production)
- [ ] Use HTTPS for all endpoints
- [ ] Add rate limiting (express-rate-limit)
- [ ] Sanitize user inputs
- [ ] Enable MongoDB replica set for production

### Performance
- [ ] Enable response compression (compression middleware)
- [ ] Add Redis for surge pricing cache (faster than DB)
- [ ] Set up CDN for static assets
- [ ] Enable database indexes (already set in models)
- [ ] Add monitoring (Sentry, LogRocket)

### Database
- [ ] Set up automated backups
- [ ] Configure connection pooling
- [ ] Add database migration scripts
- [ ] Monitor query performance

### Frontend
- [ ] Build optimized production bundle
- [ ] Enable service worker for offline support
- [ ] Add error boundaries
- [ ] Implement lazy loading for routes
- [ ] Add Google Analytics or similar

---

## Environment Variables Reference

### Backend
```env
# Required
MONGO_URI=mongodb://...
JWT_SECRET=your-secret-key

# Optional
PORT=5000
NODE_ENV=production
```

### Frontend
```env
# Required
VITE_API_URL=https://api.your-domain.com

# Optional
VITE_ENABLE_ANALYTICS=true
```

---

## Troubleshooting

### MongoDB Connection Issues
- Check connection string format
- Verify network access (whitelist IP)
- Ensure MongoDB service is running
- Test connection with `mongosh`

### CORS Errors
- Add frontend domain to backend CORS config
- Check protocol (http vs https)
- Verify API URL in frontend env

### Build Failures
- Clear node_modules and reinstall
- Check Node version compatibility (18+)
- Review build logs for specific errors
- Ensure all dependencies are in package.json

### Authentication Issues
- Verify JWT_SECRET is set consistently
- Check token expiration (default 7 days)
- Clear localStorage and re-login
- Verify Authorization header format

---

## Monitoring & Logs

### Railway
```powershell
# View logs
railway logs

# Connect to shell
railway run
```

### Render
- View logs in dashboard
- Enable persistent logs addon
- Set up log aggregation (Logtail)

### Docker
```powershell
# View all logs
docker-compose logs -f

# View specific service
docker-compose logs -f backend

# Export logs
docker-compose logs > app-logs.txt
```

---

## Backup & Recovery

### MongoDB Backup
```powershell
# Local backup
mongodump --uri="mongodb://localhost:27017/xtechon_flight" --out=./backup

# Restore
mongorestore --uri="mongodb://localhost:27017/xtechon_flight" ./backup/xtechon_flight
```

### Railway MongoDB
```powershell
# Export data
railway run mongodump --uri=$MONGO_URI --out=./backup
```

---

## Scaling Considerations

### Horizontal Scaling
- Use MongoDB Atlas auto-scaling
- Deploy multiple backend instances behind load balancer
- Use Redis for shared session/cache
- Enable sticky sessions for WebSocket support

### Database Optimization
- Create compound indexes for common queries
- Implement pagination for large datasets
- Use aggregation pipelines for complex queries
- Enable sharding for massive scale

### Cost Optimization
- Use free tiers: Railway (5$/month credit), Vercel (hobby), Render (free tier)
- Monitor usage and set alerts
- Optimize bundle size and API calls
- Use caching aggressively
