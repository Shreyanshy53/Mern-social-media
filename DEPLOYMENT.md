# ShreyVerse - Deployment Guide

ShreyVerse is a SEPARATE frontend and backend MERN stack. They must be deployed as TWO independent services.

## Architecture

```
┌─────────────────┐         ┌──────────────────┐
│   Frontend      │         │     Backend      │
│   (React+Vite)  │◄───────►│  (Node+Express)  │
│   Netlify/Vercel│         │  Render/Railway  │
│  :5173 (local)  │         │  :5000 (local)   │
└─────────────────┘         └──────────────────┘
```

---

## Backend Deployment

### Option 1: Render.com

1. **Create Account**: [render.com](https://render.com)
2. **Create New Service**:
   - Connect GitHub repo
   - Select "Web Service"
   - Name: `shreyvverse-backend`
   - Environment: `Node`
   - Build command: `npm install`
   - Start command: `npm run dev`
   - Region: Choose closest to you

3. **Environment Variables** (in Render dashboard):
   ```
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=<your-secret>
   SESSION_SECRET=<your-secret>
   CLOUDINARY_CLOUD_NAME=...
   CLOUDINARY_API_KEY=...
   CLOUDINARY_API_SECRET=...
   NODE_ENV=production
   PORT=5000
   ```

4. **Deploy**: Push to GitHub - auto-deploys

5. **Get Backend URL**: `https://shreyvverse-backend.onrender.com`

### Option 2: Railway.app

1. **Create Account**: [railway.app](https://railway.app)
2. **Create New Service**:
   - Connect GitHub
   - Select Node.js
   - Detect: Auto-configure

3. **Add Variables**: Same as Render above

4. **Deploy**: Auto-deploys on push

---

## Frontend Deployment

### Option 1: Netlify

1. **Create Account**: [netlify.com](https://netlify.com)
2. **Connect Repository**: Authorize GitHub
3. **Build Settings**:
   - Base directory: `client`
   - Build command: `npm run build`
   - Publish directory: `client/dist`
   - Environment variables:
     ```
     VITE_API_URL=https://shreyvverse-backend.onrender.com
     ```

4. **Deploy**: Auto-deploys on push to main branch

5. **Get Frontend URL**: `https://shreyvverse.netlify.app`

### Option 2: Vercel

1. **Create Account**: [vercel.com](https://vercel.com)
2. **Import Project**:
   - Connect GitHub
   - Select root directory
   - Select `client` as root

3. **Environment Variables**:
   ```
   VITE_API_URL=https://shreyvverse-backend.onrender.com
   ```

4. **Deploy**: Auto-deploys on push

5. **Get Frontend URL**: `https://shreyvverse.vercel.app`

---

## Configuration Checklist

Before deploying:

- [ ] Backend deployed and running (Render/Railway)
- [ ] Backend URL working: Test `/api/auth/me` endpoint
- [ ] Frontend environment has correct `VITE_API_URL`
- [ ] MongoDB Atlas whitelist includes backend server IP
- [ ] Cloudinary credentials are correct
- [ ] JWT_SECRET and SESSION_SECRET are strong random strings
- [ ] NODE_ENV set to `production` on backend

---

## Production URLs

After deployment, you'll have:

```
Frontend:  https://shreyvverse.netlify.app
           (or your-custom-domain.com)

Backend:   https://shreyvverse-backend.onrender.com
           (or your-backend-custom-domain)
```

Update frontend's `VITE_API_URL` to point to production backend.

---

## Database Considerations

### MongoDB Atlas

1. Set IP whitelist to allow backend server
2. Use production-grade credentials
3. Enable backups
4. Monitor usage

### Cloudinary

1. Check free tier limits
2. Monitor storage usage
3. Set up API rate limits

---

## Troubleshooting

### Frontend Can't Connect to Backend

- Check `VITE_API_URL` in frontend environment
- Verify backend is running on production
- Check MongoDB Atlas IP whitelist
- Check CORS settings on backend

### Deployment Fails

- Check build logs (Netlify/Vercel)
- Verify all environment variables are set
- Check that `server/` folder has all needed files
- Verify `client/` has vite.config.ts

### Slow Performance

- Check MongoDB indexes
- Consider upgrading MongoDB tier
- Add CDN for static assets
- Monitor backend logs for slow queries

---

## Local to Production Checklist

| Step | Local | Production |
|------|-------|-----------|
| Repository | GitHub | GitHub (same) |
| Backend | http://localhost:5000 | https://backend-url |
| Frontend | http://localhost:5173 | https://frontend-url |
| Database | Local MongoDB | MongoDB Atlas |
| Media | Cloudinary | Cloudinary (same) |
| Environment | `.env` file | Dashboard variables |

---

## Rolling Back

If something breaks:

### Render/Railway Backend
- Click "Redeploy" on previous deployment
- Or rollback to previous commit

### Netlify/Vercel Frontend
- Go to "Deploys"
- Select previous version
- Click "Publish deploy"

---

## Monitoring

### Backend (Render/Railway)
- Check logs for errors
- Monitor CPU/Memory usage
- Set up alerts for crashes

### Frontend (Netlify/Vercel)
- Monitor build status
- Check deploy logs
- Set up Sentry for runtime errors

---

## Cost Estimates (Free Tier)

- **MongoDB Atlas**: Free tier = 512MB
- **Render**: Free tier = limited
- **Netlify**: Free tier = 100GB bandwidth
- **Vercel**: Free tier = 100GB bandwidth
- **Cloudinary**: Free tier = 25GB storage

---

## Next Steps

1. Deploy backend first
2. Get production backend URL
3. Update frontend `VITE_API_URL`
4. Deploy frontend
5. Test all features
6. Monitor logs
7. Set up domain names (optional)

---

For issues: Check backend logs first, then frontend logs.
