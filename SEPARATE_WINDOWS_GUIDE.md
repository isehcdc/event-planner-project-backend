# How to Open Frontend and Backend in Separate VS Code Windows

The frontend has been moved to a separate folder outside the backend directory. Here's how to set up and run both projects in separate VS Code windows.

## 📁 New Project Structure

```
C:\Users\Marc\Downloads\
├── event-planner-backend\     ← Backend project
│   ├── src/
│   ├── package.json
│   └── .vscode/
│
└── event-planner-frontend\    ← Frontend project (separate folder!)
    ├── src/
    ├── package.json
    └── .vscode/
```

## 🚀 Step-by-Step Setup

### Step 1: Open Backend in VS Code

1. Open VS Code
2. Click **File → Open Folder** (or press `Ctrl+K Ctrl+O`)
3. Navigate to: `C:\Users\Marc\Downloads\event-planner-backend`
4. Click **Select Folder**

You now have the backend open in VS Code Window #1!

### Step 2: Open Frontend in a New VS Code Window

1. **In VS Code**, click **File → New Window** (or press `Ctrl+Shift+N`)
   - This opens a completely new VS Code window
2. In the new window, click **File → Open Folder**
3. Navigate to: `C:\Users\Marc\Downloads\event-planner-frontend`
4. Click **Select Folder**

You now have the frontend open in VS Code Window #2!

### Step 3: Install Dependencies

**In Backend Window:**
```bash
npm install
```

**In Frontend Window:**
```bash
npm install
```

### Step 4: Set Up Environment Variables

**Backend** - Create `.env` file in `event-planner-backend/`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=event_planner
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
PORT=4000
```

**Frontend** - Create `.env` file in `event-planner-frontend/` (optional):
```env
VITE_API_URL=http://localhost:4000/api
```

### Step 5: Run Both Projects

**In Backend Window:**
- Press `F5` or go to Run and Debug → Select "Launch Backend Server"
- Or run in terminal: `npm run dev`
- Backend runs on `http://localhost:4000`

**In Frontend Window:**
- Press `F5` or go to Run and Debug → Select "Launch Frontend Dev Server"
- Or run in terminal: `npm run dev`
- Frontend runs on `http://localhost:3000`

## 🎯 Quick Reference

### Backend Window Commands
- **Start:** `npm run dev` or press `F5`
- **Port:** 4000
- **Location:** `C:\Users\Marc\Downloads\event-planner-backend`

### Frontend Window Commands
- **Start:** `npm run dev` or press `F5`
- **Port:** 3000
- **Location:** `C:\Users\Marc\Downloads\event-planner-frontend`

## 💡 Tips

1. **Side-by-Side Windows:**
   - Drag VS Code windows to arrange them side-by-side
   - Use Windows Snap (Win + Left/Right Arrow) to split screen

2. **Terminal Shortcuts:**
   - `Ctrl+`` (backtick) - Toggle terminal
   - `Ctrl+Shift+`` - New terminal

3. **Quick File Switching:**
   - `Ctrl+P` - Quick open file
   - `Ctrl+Tab` - Switch between open files

4. **Multi-Window Management:**
   - Each window is independent
   - You can have different extensions enabled per window
   - Different themes/settings per window

## 🔗 How They Connect

The frontend connects to the backend via:
- **API URL:** `http://localhost:4000/api`
- Configured in `frontend/src/services/api.js`
- Can be overridden with `VITE_API_URL` environment variable

## ✅ Verification

1. Backend is running → Check terminal shows "Server started on port 4000"
2. Frontend is running → Check terminal shows "Local: http://localhost:3000"
3. Open browser → Go to `http://localhost:3000`
4. Register/Login → Should connect to backend successfully!

## 🐛 Troubleshooting

**Frontend can't connect to backend:**
- Make sure backend is running on port 4000
- Check `.env` file in frontend has correct `VITE_API_URL`
- Verify CORS is enabled in backend (it is by default)

**Port already in use:**
- Backend: Change `PORT` in `.env` file
- Frontend: Change `port` in `vite.config.js`

**Can't find the frontend folder:**
- It's located at: `C:\Users\Marc\Downloads\event-planner-frontend`
- One level up from the backend folder

---

Happy coding with separate windows! 🎉

