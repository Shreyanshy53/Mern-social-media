# 🪟 ShreyVerse - Windows Setup Guide

## Issue: NODE_ENV not recognized on Windows

If you get this error on Windows:
```
'NODE_ENV' is not recognized as an internal or external command
```

**Solution:** Use the Windows batch scripts provided below.

---

## Quick Fix for Windows

### Option 1: Use Windows Batch Scripts (Easiest)

#### Backend on Windows

Create a file named `dev-windows.bat` in the **root** folder:

```batch
@echo off
cd server
set NODE_ENV=development
call npx tsx server/index-dev.ts
pause
```

**To run:** Double-click `dev-windows.bat` in File Explorer, OR:
```bash
dev-windows.bat
```

#### Frontend on Windows

Create a file named `dev-frontend.bat` in the **client** folder:

```batch
@echo off
set VITE_API_URL=http://localhost:5000
call npm run dev
pause
```

**To run:** Double-click `dev-frontend.bat`, OR:
```bash
cd client
dev-frontend.bat
```

---

### Option 2: Run Commands Manually on Windows (PowerShell)

#### Terminal 1 - Backend (PowerShell)
```powershell
cd server
$env:NODE_ENV='development'
npx tsx server/index-dev.ts
```

#### Terminal 2 - Frontend (PowerShell)
```powershell
cd client
$env:VITE_API_URL='http://localhost:5000'
npm run dev
```

---

### Option 3: Install cross-env Package

If you prefer to use the npm scripts as-is, install cross-env:

```bash
npm install --save-dev cross-env
```

Then update package.json scripts (from root):

**In package.json**, change:
```json
"dev": "NODE_ENV=development tsx server/index-dev.ts"
```

To:
```json
"dev": "cross-env NODE_ENV=development tsx server/index-dev.ts"
```

Then use: `npm run dev` normally.

---

## Recommended: Use Option 1 (Batch Scripts)

This is the easiest for Windows users:

1. **Create `dev-windows.bat`** in root folder
2. **Create `dev-frontend.bat`** in client folder
3. **Double-click both files** in separate File Explorer windows

---

## Environment Variables

Make sure you have:
- **Root `.env`** with MongoDB, JWT secrets, Cloudinary creds
- **`client/.env`** with `VITE_API_URL=http://localhost:5000`

---

## Ports

- Backend: http://localhost:5000
- Frontend: http://localhost:5173

---

**Questions?** Check README.md or SETUP_GUIDE.md
