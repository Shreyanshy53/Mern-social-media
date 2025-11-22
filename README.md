# ShreyVerse - Cosmic Social Media Platform

A full-featured MERN (MongoDB, Express, React, Node.js) stack social media platform with real-time messaging, audio/video calling, stories, and more.

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication with password hashing
- **Social Profiles**: User profiles with personal info (DOB, city), follow system
- **Posts & Media**: Create posts with image/video uploads via Cloudinary
- **Comments & Likes**: Full commenting system and like functionality
- **Stories**: 24-hour ephemeral stories (Instagram-style)
- **Real-time Chat**: One-to-one messaging with WebSocket support
- **Audio/Video Calling**: WebRTC-based peer-to-peer calling
- **File Attachments**: Share files in chat messages
- **Notifications**: Real-time notifications for likes, comments, follows
- **User Search**: Search users by username or full name
- **Dark/Light Theme**: Beautiful cosmic galaxy blue & stardust white color scheme
- **Responsive Design**: Mobile-first responsive layout

## 📋 Tech Stack

**Frontend:**
- React 18+ with TypeScript
- TailwindCSS + ShadCN/UI components
- Wouter for routing
- TanStack Query (React Query) for data fetching
- Framer Motion for animations

**Backend:**
- Node.js + Express
- MongoDB with Mongoose ODM
- Socket.io for real-time features
- WebSocket for WebRTC signaling
- JWT for authentication
- Cloudinary for media uploads
- Bcryptjs for password hashing

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher): [Download](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **Git**: [Download](https://git-scm.com/)
- **MongoDB Atlas Account**: [Create Free Cluster](https://www.mongodb.com/cloud/atlas)
- **Cloudinary Account**: [Sign Up](https://cloudinary.com/users/register/free) (for media uploads)

## 📦 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd shreyvverse
```

### 2. Install Dependencies

Install both frontend and backend dependencies:

```bash
# Install root dependencies
npm install

# Note: Dependencies are shared in the monorepo structure
# The npm install command installs all packages defined in package.json
```

### 3. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority

# JWT Secret (generate a random string, e.g., using: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
JWT_SECRET=your_jwt_secret_key_here

# Session Secret
SESSION_SECRET=your_session_secret_key_here

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Application Port
PORT=5000

# Environment
NODE_ENV=development
```

### 4. MongoDB Atlas Setup

1. Create a MongoDB Atlas account at [atlas.mongodb.com](https://atlas.mongodb.com)
2. Create a new cluster (free tier available)
3. Create a database user with username and password
4. Get your connection string (it will look like: `mongodb+srv://user:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority`)
5. Replace the values in your `.env` file

### 5. Cloudinary Setup

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Go to your Dashboard to find:
   - Cloud Name
   - API Key
   - API Secret
3. Add these to your `.env` file

### 6. Generate JWT Secret

Generate a secure random string for JWT_SECRET:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and add it to your `.env` file.

## 🎯 Running the Application

### ⚠️ CRITICAL: Separate Frontend & Backend

**This is a SEPARATE frontend and backend setup - NOT a combined app!**

#### ❌ WRONG (DO NOT DO THIS)
```bash
# Do NOT run from root
cd shreyvverse
npm run dev    # This will NOT work correctly
```

#### ✅ CORRECT (Use Two Separate Terminals)

### Windows Users 🪟

**Use the batch scripts for easiest setup:**

1. **Backend:** Double-click `dev-windows.bat` in root folder
2. **Frontend:** Double-click `dev-frontend.bat` in client folder

Or see **WINDOWS_SETUP.md** for alternative methods.

### Mac/Linux Users 🍎🐧

**Terminal 1: Start Backend Server**
```bash
cd server
npm install    # First time only
npm run dev    # Runs on http://localhost:5000
```

Expected output:
```
10:15:25 AM [express] serving on port 5000
✅ MongoDB connected successfully
```

**Terminal 2: Start Frontend (in a NEW terminal)**
```bash
cd client
npm install    # First time only
npm run dev    # Runs on http://localhost:5173
```

Expected output:
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Access the Application

- **Frontend URL:** http://localhost:5173 ← Open this in browser
- **Backend API:** http://localhost:5000 (backend only, not for browser)
- **Both terminals MUST stay running** while using the app

### Deployment

Backend and frontend are deployed as two SEPARATE services:
- **Backend** → Deploy to Render/Railway (Node.js)
- **Frontend** → Deploy to Netlify/Vercel (React)

### Production Mode

To build and run for production:

```bash
# Build the frontend
npm run build

# Start production server
npm run start
```

## 📱 First Time Setup

1. Navigate to `http://localhost:5000/register`
2. Create a new account with:
   - Full Name
   - Username (unique identifier)
   - Email
   - Password
3. Fill in your profile information (DOB, city, avatar)
4. Start creating posts and connecting with others!

## 🔧 Project Structure

```
shreyvverse/
├── client/                      # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable UI components
│   │   ├── contexts/           # React contexts (Auth, Theme, Socket)
│   │   ├── hooks/              # Custom hooks
│   │   └── lib/                # Utility functions
│   ├── index.html              # Entry HTML
│   └── vite.config.ts          # Vite configuration
├── server/                      # Backend (Express + Node.js)
│   ├── index.ts                # Main server file
│   ├── routes/                 # API routes
│   ├── models/                 # Mongoose models
│   ├── middleware/             # Express middleware
│   └── config/                 # Configuration files
├── shared/                      # Shared types and schemas
│   └── schema.ts               # Zod validation schemas
├── package.json                # Root dependencies
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/:userId` - Get user profile
- `GET /api/users/search?query=...` - Search users
- `PATCH /api/users/:userId` - Update user profile
- `POST /api/users/:userId/follow` - Follow user
- `POST /api/users/:userId/unfollow` - Unfollow user

### Posts
- `GET /api/posts/feed` - Get feed posts
- `GET /api/posts/explore` - Get explore posts
- `POST /api/posts` - Create post
- `PATCH /api/posts/:postId` - Update post
- `DELETE /api/posts/:postId` - Delete post
- `POST /api/posts/:postId/like` - Like post
- `POST /api/posts/:postId/comments` - Add comment
- `GET /api/posts/:postId/comments` - Get comments

### Chat
- `GET /api/conversations` - Get user conversations
- `POST /api/conversations` - Create conversation
- `GET /api/conversations/:conversationId/messages` - Get messages

### WebSocket Events
- `authenticate` - Authenticate WebSocket connection
- `message` - Send real-time message
- `online-users` - Get online users list

## 🎨 Customization

### Change Theme Colors

Edit `client/src/index.css` to modify the Galaxy Blue & Stardust White color scheme:

```css
:root {
  --primary: 221 80% 45%;        /* Galaxy Blue */
  --background: 0 0% 97%;        /* Stardust White */
  /* ... other colors ... */
}
```

### Update Application Name

1. Edit `client/index.html` - Change `<title>ShreyVerse - Connect & Share</title>`
2. Edit `client/src/components/layout/AppLayout.tsx` - Change the sidebar title

## 🐛 Troubleshooting

### WebSocket Connection Error
- Ensure your server is running on the correct port
- Check browser console for the actual error message
- Verify `MONGODB_URI` is correct in `.env`

### Media Upload Failed
- Verify Cloudinary credentials are correct
- Check that your Cloudinary account is active
- Ensure file size doesn't exceed upload limits

### MongoDB Connection Error
- Check your MongoDB Atlas IP whitelist includes your current IP
- Verify database user credentials
- Ensure the connection string includes the database name

### Port Already in Use
Change the port in `package.json` dev script:
```bash
PORT=3000 npm run dev
```

## 📚 Documentation

- **Frontend Components**: Check `client/src/components/` for component structure
- **API Routes**: Check `server/routes/` for endpoint documentation
- **Database Models**: Check `server/models/` for schema documentation
- **Design Guidelines**: Check `design_guidelines.md` for UI/UX specifications

## 🚀 Deployment

### Deploy to Production

The application can be deployed to services like:
- **Heroku**: `git push heroku main`
- **Vercel** (Frontend): Connect GitHub repo to Vercel
- **Railway**: Push to main branch
- **AWS/Azure**: Use container deployment

**Important Environment Variables for Production:**
- Set `NODE_ENV=production`
- Use strong, randomly generated `JWT_SECRET` and `SESSION_SECRET`
- Update `MONGODB_URI` to production database
- Configure CORS for your production domain

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Run production server
npm run lint         # Run ESLint (if configured)
npm run type-check   # Run TypeScript type checking
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋 Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the development team.

## 🎯 Roadmap

- [ ] Group chats
- [ ] User-to-user video call improvements
- [ ] Stories with filters and effects
- [ ] Post scheduling
- [ ] Analytics dashboard
- [ ] Payment integration for premium features
- [ ] Mobile app (React Native)

---

**ShreyVerse** - Connect with the cosmos of friends 🚀✨
