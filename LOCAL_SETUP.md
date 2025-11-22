# 🚀 ShreyVerse - Local Development Setup

**IMPORTANT:** This is a MERN app with SEPARATE frontend and backend.

## Quick Start (Copy-Paste Commands)

### 1️⃣ Clone & Setup

```bash
git clone <your-repo-url>
cd shreyvverse
```

### 2️⃣ Backend Setup (Terminal 1)

```bash
cd server
npm install
npm run dev
```

✅ Shows: `[express] serving on port 5000`

### 3️⃣ Frontend Setup (Terminal 2 - NEW TERMINAL)

```bash
cd client
npm install
npm run dev
```

✅ Shows: `Local: http://localhost:5173/`

### 4️⃣ Open Browser

Go to: **http://localhost:5173**

---

## ⚠️ Critical Requirements

### Environment Variables

**Root `.env` file** (for backend):
```env
MONGODB_URI=mongodb+srv://user:password@cluster.xxxxx.mongodb.net/shreyvverse
JWT_SECRET=<your-random-secret>
SESSION_SECRET=<your-random-secret>
CLOUDINARY_CLOUD_NAME=<your-cloud-name>
CLOUDINARY_API_KEY=<your-api-key>
CLOUDINARY_API_SECRET=<your-api-secret>
PORT=5000
NODE_ENV=development
```

**`client/.env` file** (for frontend):
```env
VITE_API_URL=http://localhost:5000
```

### Ports

- **Backend:** http://localhost:5000
- **Frontend:** http://localhost:5173

### Both Terminals Must Run

❌ Don't close Terminal 1 while using the app
❌ If backend crashes, restart it and refresh browser

---

## Getting Credentials

### MongoDB Atlas
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free cluster
3. Create user (username/password)
4. Get connection string → Add to `.env`

### Cloudinary
1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up
3. Go to Dashboard
4. Copy Cloud Name, API Key, API Secret → Add to `.env`

---

## Full Setup Guide

See **SETUP_GUIDE.md** for detailed step-by-step instructions.

---

## Deployment

When deploying to production:

### Backend
- Deploy to **Render** or **Railway**
- Use your production MongoDB URI
- Update production environment variables

### Frontend  
- Deploy to **Netlify** or **Vercel**
- Set `VITE_API_URL=<your-backend-url>`

They deploy as two completely separate services.

---

**Questions?** Check SETUP_GUIDE.md or README.md
