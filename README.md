# Event Planner - Full Stack Application

A full-stack event planning application with React frontend and Node.js/Express backend.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MySQL database
- VS Code (recommended)

### Setup Instructions

1. **Database Setup:**
   - Make sure MySQL is running
   - Create a `.env` file in the root directory:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=event_planner
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRES_IN=7d
   PORT=4000
   ```
   - Run `migrations/init.sql` to create the database schema

2. **Backend Setup:**
   ```bash
   npm install
   npm run dev
   ```
   Backend runs on `http://localhost:4000`

3. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:3000`

## 📖 Detailed Setup Guide

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for comprehensive instructions on:
- Running both servers in VS Code
- Using VS Code launch configurations
- Troubleshooting common issues
- Project structure overview

## 🎯 Features

- User authentication (Register/Login)
- JWT-based session management
- Create, Read, Update, Delete events
- Beautiful, modern UI
- Responsive design

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express
- MySQL
- JWT authentication
- bcryptjs for password hashing

**Frontend:**
- React 18
- React Router
- Axios for API calls
- Context API for state management
- Vite for fast development

## 📁 Project Structure

```
event-planner-backend/
├── frontend/              # React frontend application
├── src/                   # Backend source code
│   ├── controllers/      # Route controllers
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   └── config/           # Database configuration
├── migrations/           # Database schema
└── .vscode/              # VS Code configurations
```

## 🔗 API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/events` - Get all events (protected)
- `POST /api/events` - Create event (protected)
- `PUT /api/events/:id` - Update event (protected)
- `DELETE /api/events/:id` - Delete event (protected)

## 📝 License

ISC

