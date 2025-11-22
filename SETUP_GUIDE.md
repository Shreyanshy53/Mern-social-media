# ShreyVerse - Complete Setup Guide

This guide walks you through setting up ShreyVerse locally for development.

## ⚠️ CRITICAL: Separate Frontend & Backend

**This is a SEPARATE frontend and backend MERN setup.**

❌ **DO NOT run from root folder**
❌ **DO NOT use a single `npm run dev` command**

You MUST run client and server in TWO separate terminals from their own folders.

## ⏱️ Estimated Setup Time: 15-20 minutes

## Step 1: Prerequisites Installation (5 minutes)

### Install Node.js
1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS version (v18 or higher)
3. Follow the installer
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Install Git
1. Go to [git-scm.com](https://git-scm.com/)
2. Download and install
3. Verify installation:
   ```bash
   git --version
   ```

## Step 2: Project Setup (2 minutes)

### Clone the Repository
```bash
git clone <your-repository-url>
cd shreyvverse
```

⚠️ **DO NOT run `npm install` from root!** Install dependencies in each folder separately (see Step 6).

## Step 3: External Services Setup (8 minutes)

### 3A: MongoDB Atlas Setup

1. **Create Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Click "Start free" and create an account
   - Verify your email

2. **Create a Cluster**
   - Click "Create a Deployment"
   - Select "Free" tier
   - Choose your region (keep default)
   - Click "Create Cluster"
   - Wait 1-2 minutes for cluster to initialize

3. **Create Database User**
   - Go to "Database Access" in the sidebar
   - Click "Add New Database User"
   - Set Username and Password (remember these!)
   - Click "Add User"

4. **Whitelist Your IP**
   - Go to "Network Access" in the sidebar
   - Click "Add IP Address"
   - Click "Add Current IP Address"
   - Or select "Allow from anywhere" for development

5. **Get Connection String**
   - Go to "Clusters" → Click "Connect"
   - Select "Connect your application"
   - Copy the connection string
   - Replace `<username>` and `<password>` with your database user credentials
   - Replace `<database>` with `shreyvverse` or your chosen database name
   - Example: `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/shreyvverse?retryWrites=true&w=majority`

### 3B: Cloudinary Setup

1. **Create Account**
   - Go to [cloudinary.com](https://cloudinary.com/)
   - Click "Sign up for free"
   - Complete registration

2. **Get Credentials**
   - Go to Dashboard
   - You'll see:
     - **Cloud Name**: Copy this
     - **API Key**: Copy this
     - **API Secret**: Click "Show" and copy this

## Step 4: Environment Configuration (2 minutes)

1. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` with your credentials**
   
   Open `.env` in your text editor and fill in:

   ```env
   # MongoDB URI from step 3A
   MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/shreyvverse?retryWrites=true&w=majority

   # Generate JWT Secret (run this in terminal):
   # node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   JWT_SECRET=paste_the_generated_string_here

   # Generate Session Secret (run this in terminal):
   # node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   SESSION_SECRET=paste_the_generated_string_here

   # Cloudinary credentials from step 3B
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret

   PORT=5000
   NODE_ENV=development
   ```

3. **Generate Secure Secrets**
   ```bash
   # Run in terminal to generate JWT_SECRET
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   
   # Run again for SESSION_SECRET
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

## Step 5: Create Client Environment File

1. **Create `.env` in the client folder**
   ```bash
   cp client/.env.example client/.env
   ```

2. **Verify the content** (should contain):
   ```env
   VITE_API_URL=http://localhost:5000
   ```

## Step 6: Run the Application (MUST use TWO SEPARATE TERMINALS)

### ❌ WRONG WAY (DO NOT DO THIS)
```bash
# ❌ This will NOT work
cd shreyvverse
npm run dev
```

### ✅ CORRECT WAY

#### For Windows Users 🪟

See **WINDOWS_SETUP.md** for batch script instructions.

Quick way:
1. Double-click `dev-windows.bat` (backend)
2. Double-click `client/dev-frontend.bat` (frontend)

#### For Mac/Linux Users 🍎🐧

**Terminal 1: Start Backend Server (from server folder)**
```bash
cd server
npm install        # First time only
npm run dev        # Runs on http://localhost:5000
```

You should see:
```
10:15:25 AM [express] serving on port 5000
✅ MongoDB connected successfully
```

**Terminal 2: Start Frontend (NEW terminal, from client folder)**
```bash
cd client
npm install        # First time only
npm run dev        # Runs on http://localhost:5173
```

You should see:
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**⚠️ CRITICAL:** 
- Both terminals MUST keep running
- Backend: http://localhost:5000
- Frontend: http://localhost:5173
- Frontend connects to backend via `VITE_API_URL=http://localhost:5000`

## Step 7: Access the Application

1. Open your browser
2. Go to: `http://localhost:5173` (Frontend)
3. You should see the ShreyVerse login page

## Step 8: Create Your Account

1. Click "Sign up"
2. Fill in:
   - Full Name
   - Username (unique)
   - Email
   - Password
3. Click "Create Account"
4. You're in! 🎉

## ✅ Verification Checklist

- [ ] Node.js installed (`node --version` shows v18+)
- [ ] Git installed (`git --version` works)
- [ ] Project cloned
- [ ] Dependencies installed (`npm install` completed)
- [ ] MongoDB Atlas cluster created and user set up
- [ ] Cloudinary account created with credentials
- [ ] Root `.env` file created with all credentials filled in
- [ ] Client `.env` file created with `VITE_API_URL=http://localhost:5000`
- [ ] Backend running: `cd server && npm run dev` (Terminal 1, port 5000)
- [ ] Frontend running: `cd client && npm run dev` (Terminal 2, port 5173)
- [ ] Browser access to `http://localhost:5173` works
- [ ] Can create an account and login

## 🆘 Troubleshooting

### "Cannot find module" error
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### MongoDB connection fails
- Check your `.env` file has the correct `MONGODB_URI`
- Verify username and password are correct
- Check IP is whitelisted in MongoDB Atlas Network Access
- Try replacing `<password>` with URL-encoded version if it has special characters

### Cloudinary upload fails
- Verify your API credentials are correct in `.env`
- Check your Cloudinary account is active
- Verify you haven't exceeded free tier limits

### Port 5000 already in use
```bash
# Use a different port
PORT=3000 npm run dev
```

### WebSocket/HMR errors in browser console
- These are Vite dev server warnings - **completely safe to ignore**
- They don't affect application functionality
- Won't appear in production builds
- Only occur in development mode on certain hosting platforms

### "Invalid hook call" warnings
- These are React warnings about component nesting
- They're harmless and don't break the app
- Can be safely ignored in development

### Frontend shows "API Error" or can't connect to backend
- Make sure backend Terminal 1 is running (`cd server && npm run dev`)
- Check that `client/.env` has `VITE_API_URL=http://localhost:5000`
- Verify backend is on port 5000
- Refresh the browser (Ctrl+R or Cmd+R)

### Both terminals need to run simultaneously
- Don't close Terminal 1 while using the app
- If backend stops, restart it and refresh your browser
- If frontend stops, restart it and navigate back to http://localhost:5173

### Still have issues?
1. Check all error messages in both terminals carefully
2. Verify each `.env` variable is correct
3. Make sure all prerequisites are installed
4. Try stopping (Ctrl+C) and running again
5. Check the logs in the terminal for the actual error message

## 📚 Next Steps

1. Read `README.md` for feature documentation
2. Check `design_guidelines.md` for UI information
3. Explore the codebase in `client/src/` and `server/`
4. Start building! 🚀

## 🎯 Common First Tasks

- Create a post with an image
- Search for other users
- Send a message to a user
- Follow/unfollow users
- Like and comment on posts
- Create a story
- Try the dark mode toggle

---

**Need more help?** Check the README.md or review the error messages carefully - they usually tell you exactly what's wrong!
