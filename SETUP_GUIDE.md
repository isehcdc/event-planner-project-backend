# Event Planner - Full Stack Setup Guide

This guide will help you set up and run both the backend and frontend in VS Code.

> **Note:** The frontend is now in a separate folder (`event-planner-frontend`) outside the backend directory. See [SEPARATE_WINDOWS_GUIDE.md](./SEPARATE_WINDOWS_GUIDE.md) for instructions on opening both in separate VS Code windows.

## 📋 Prerequisites

- Node.js (v16 or higher) installed
- MySQL database server running
- VS Code installed

## 🗄️ Database Setup

1. Make sure MySQL is running on your system
2. Create a `.env` file in the root directory (backend) with:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=event_planner
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
PORT=4000
```

3. Run the database migration:
   - Open MySQL command line or MySQL Workbench
   - Run the SQL commands from `migrations/init.sql`

## 🔧 Backend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Update server.js** (if needed):
   - The backend uses `src/index.js` as the main entry point
   - Make sure your `package.json` scripts point to the correct file

3. **Start the backend:**
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:4000`

## 🎨 Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd ../event-planner-frontend
   ```
   > **Note:** The frontend is in a separate folder at the same level as the backend.

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file** (optional, defaults are set):
   ```env
   VITE_API_URL=http://localhost:4000/api
   ```

4. **Start the frontend:**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

## 🚀 Running Both in VS Code

### Recommended: Separate VS Code Windows

**See [SEPARATE_WINDOWS_GUIDE.md](./SEPARATE_WINDOWS_GUIDE.md) for detailed instructions on opening frontend and backend in separate VS Code windows.**

### Method 1: Separate Windows (Recommended)

1. **Open Backend:**
   - Open VS Code
   - File → Open Folder → `event-planner-backend`
   - Press `F5` to start backend

2. **Open Frontend in New Window:**
   - File → New Window (Ctrl+Shift+N)
   - File → Open Folder → `event-planner-frontend`
   - Press `F5` to start frontend

### Method 2: Manual Terminal Commands

**Terminal 1 (Backend):**
```bash
cd event-planner-backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd event-planner-frontend
npm run dev
```

## 📁 Project Structure

```
C:\Users\Marc\Downloads\
├── event-planner-backend/    # Backend project
│   ├── src/                  # Backend source
│   │   ├── controllers/      # Route controllers
│   │   ├── routes/           # API routes
│   │   ├── middleware/       # Auth middleware
│   │   └── config/           # Database config
│   ├── .vscode/              # VS Code configs
│   ├── package.json
│   └── SETUP_GUIDE.md
│
└── event-planner-frontend/   # Frontend project (separate folder!)
    ├── src/
    │   ├── components/       # React components
    │   ├── context/          # Auth context
    │   ├── services/         # API services
    │   └── App.jsx           # Main app component
    ├── package.json
    └── vite.config.js
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Events (Protected - requires JWT token)
- `GET /api/events` - Get all events for logged-in user
- `POST /api/events` - Create a new event
- `PUT /api/events/:id` - Update an event
- `DELETE /api/events/:id` - Delete an event

## 🐛 Troubleshooting

### Backend won't start
- Check if MySQL is running
- Verify `.env` file exists and has correct database credentials
- Make sure port 4000 is not already in use

### Frontend won't start
- Make sure you're in the `frontend` directory when running `npm install`
- Check if port 3000 is available
- Verify Node.js version is 16+

### CORS Errors
- The backend already has CORS enabled
- Make sure backend is running on port 4000
- Check that `VITE_API_URL` in frontend matches backend URL

### Database Connection Errors
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database `event_planner` exists

## 💡 Tips for VS Code

1. **Use Integrated Terminal:**
   - View → Terminal (Ctrl+` or Cmd+`)
   - You can split terminals to run both servers side-by-side

2. **Debugging:**
   - Set breakpoints in your code
   - Use the Debug panel to step through code
   - Check the Debug Console for logs

3. **Extensions Recommended:**
   - ESLint
   - Prettier
   - MySQL (for database management)
   - REST Client (for testing API endpoints)

4. **Multi-root Workspace:**
   - You can open both frontend and backend folders in VS Code
   - File → Add Folder to Workspace

## 🎯 Quick Start Checklist

- [ ] MySQL is running
- [ ] Database created (run migrations/init.sql)
- [ ] Backend `.env` file configured
- [ ] Backend dependencies installed (`npm install`)
- [ ] Frontend dependencies installed (`cd frontend && npm install`)
- [ ] Backend running on port 4000
- [ ] Frontend running on port 3000
- [ ] Open browser to `http://localhost:3000`

## 📝 Next Steps

1. Register a new account
2. Create your first event
3. Explore the CRUD functionality
4. Customize the UI to your liking!

Happy coding! 🚀

