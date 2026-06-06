# PitchMate — Cricket Club Management System

Authentication module for **PitchMate**, a modern cricket club management platform.

## Tech Stack

| Layer    | Technologies                                      |
| -------- | ------------------------------------------------- |
| Frontend | React 18, React Router DOM, Axios, Context API    |
| Backend  | Node.js, Express.js, JWT, bcryptjs                |
| Database | MongoDB, Mongoose ODM                             |

---

## Project Structure

```
pitchmate/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   └── authController.js  # Register, login, profile logic
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification
│   ├── models/
│   │   └── User.js            # User schema & password hashing
│   ├── routes/
│   │   └── authRoutes.js      # Auth API routes
│   ├── utils/
│   │   └── generateToken.js   # JWT token generator
│   ├── .env                   # Environment variables
│   ├── server.js              # Express entry point
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── cricket-ball.svg   # Favicon / logo placeholder
    ├── src/
    │   ├── api/
    │   │   └── authApi.js     # Axios API calls
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── LoginForm.jsx
    │   │   └── RegisterForm.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx # Auth state management
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── Dashboard.jsx
    │   ├── routes/
    │   │   └── ProtectedRoute.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css          # Cricket-themed styles
    ├── .env
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## Prerequisites

- **Node.js** v18 or higher
- **MongoDB** running locally (or a MongoDB Atlas connection string)
- **npm** or **yarn**

---

## Setup Instructions

### 1. Start MongoDB

Make sure MongoDB is running on your machine:

```bash
# Windows (if installed as a service)
net start MongoDB

# macOS (Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

Or use [MongoDB Atlas](https://www.mongodb.com/atlas) and update `MONGO_URI` in `backend/.env`.

### 2. Backend Setup

```bash
cd backend
npm install
```

Edit `backend/.env` if needed:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/pitchmate
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=7d
```

Start the backend server:

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:5000`.

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will open at `http://localhost:3000`.

---

## API Endpoints

### POST `/api/auth/register`

Register a new user.

**Request Body:**
```json
{
  "firstName": "Vineth",
  "lastName": "Induwara",
  "email": "vineth@gmail.com",
  "password": "Password123",
  "role": "player"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbG...",
  "user": {
    "_id": "...",
    "firstName": "Vineth",
    "lastName": "Induwara",
    "email": "vineth@gmail.com",
    "role": "player"
  }
}
```

### POST `/api/auth/login`

Authenticate an existing user.

**Request Body:**
```json
{
  "email": "vineth@gmail.com",
  "password": "Password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbG...",
  "user": { ... }
}
```

### GET `/api/auth/profile` (Protected)

Get the current user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "user": { ... }
}
```

### Error Response Format

```json
{
  "success": false,
  "message": "Error description"
}
```

---

## User Roles

| Role       | Description                              |
| ---------- | ---------------------------------------- |
| `player`   | View stats, schedules, and fixtures      |
| `coach`    | Manage training and team strategy        |
| `selector` | Review performances, manage selections   |
| `admin`    | Full club management access              |

---

## Frontend Features

- **JWT Authentication** — token stored in `localStorage`, persists across page refreshes
- **Protected Routes** — unauthenticated users redirected to `/login`
- **Form Validation** — client-side validation with inline error messages
- **Password Toggle** — show/hide password on login and register forms
- **Toast Notifications** — success/error feedback via `react-hot-toast`
- **Loading Spinners** — shown during API calls and session verification
- **Responsive Design** — mobile-friendly cricket-themed UI

---

## Environment Variables

### Backend (`backend/.env`)

| Variable         | Description                    | Default                              |
| ---------------- | ------------------------------ | ------------------------------------ |
| `PORT`           | Server port                    | `5000`                               |
| `MONGO_URI`      | MongoDB connection string      | `mongodb://localhost:27017/pitchmate`|
| `JWT_SECRET`     | Secret key for signing JWTs    | *(change in production)*             |
| `JWT_EXPIRES_IN` | Token expiration duration      | `7d`                                 |

### Frontend (`frontend/.env`)

| Variable       | Description          | Default                     |
| -------------- | -------------------- | --------------------------- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Vineth","lastName":"Induwara","email":"vineth@gmail.com","password":"Password123","role":"player"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"vineth@gmail.com","password":"Password123"}'

# Profile (replace TOKEN with the JWT from login/register)
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer TOKEN"
```

---

## License

ISC
