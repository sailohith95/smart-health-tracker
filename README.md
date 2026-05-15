# 🏥 Smart Health Tracker

A full-stack MERN web application for tracking daily health metrics including calories, water intake, steps, and workouts. Features JWT authentication, interactive dashboards with charts, AI-like health suggestions, and PWA support.

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18+-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [License](#license)

---

## ✨ Features

- **User Authentication** — Register, login, and logout with JWT-based security
- **Health Record Management** — Add, edit, delete, and view daily health records
- **Interactive Dashboard** — Summary cards, 7-day activity charts, and recent records
- **AI-Like Suggestions** — Rule-based smart health tips based on your daily data
- **Profile Page** — View account details, total records, and membership info
- **Responsive Design** — Fully responsive UI with Tailwind CSS (mobile, tablet, desktop)
- **PWA Ready** — Progressive Web App manifest for installable experience
- **Data Isolation** — Each user can only access their own health data

---

## 🛠 Tech Stack

| Layer      | Technology                            |
| ---------- | ------------------------------------- |
| Frontend   | React 18, Vite, Tailwind CSS         |
| Backend    | Node.js, Express.js                  |
| Database   | MongoDB Atlas, Mongoose              |
| Auth       | JSON Web Tokens (JWT), bcryptjs      |
| Charts     | Recharts                             |
| HTTP       | Axios                                |
| Routing    | React Router DOM v6                  |
| Icons      | React Icons                          |
| Dev Tools  | Nodemon, dotenv, CORS                |

---

## 📁 Project Structure

```
smart-health-tracker/
├── client/                  # React frontend (Vite)
│   ├── public/              # Static assets & PWA manifest
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page-level components
│   │   ├── context/         # React Context (Auth)
│   │   ├── routes/          # App routing config
│   │   ├── services/        # API service layer
│   │   └── utils/           # Utility functions
│   └── ...config files
│
├── server/                  # Express backend
│   ├── config/              # Database configuration
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Auth & error middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # Express route definitions
│   └── utils/               # Token generation
│
├── README.md
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/smart-health-tracker.git
cd smart-health-tracker
```

### 2. Setup the server

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

Start the server:

```bash
npm run dev
```

### 3. Setup the client

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the client:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 🔑 Environment Variables

### Server (`server/.env`)

| Variable     | Description                      |
| ------------ | -------------------------------- |
| `PORT`       | Server port (default: 5000)      |
| `MONGO_URI`  | MongoDB Atlas connection string  |
| `JWT_SECRET` | Secret key for JWT signing       |
| `NODE_ENV`   | Environment (development/production) |

### Client (`client/.env`)

| Variable             | Description              |
| -------------------- | ------------------------ |
| `VITE_API_BASE_URL`  | Backend API base URL     |

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint              | Description          | Auth  |
| ------ | --------------------- | -------------------- | ----- |
| POST   | `/api/auth/register`  | Register a new user  | No    |
| POST   | `/api/auth/login`     | Login & get JWT      | No    |
| GET    | `/api/auth/me`        | Get current user     | Yes   |

### Health Records

| Method | Endpoint              | Description             | Auth  |
| ------ | --------------------- | ----------------------- | ----- |
| GET    | `/api/records`        | Get all user records    | Yes   |
| POST   | `/api/records`        | Create a new record     | Yes   |
| PUT    | `/api/records/:id`    | Update a record         | Yes   |
| DELETE | `/api/records/:id`    | Delete a record         | Yes   |

### Dashboard

| Method | Endpoint                  | Description                    | Auth  |
| ------ | ------------------------- | ------------------------------ | ----- |
| GET    | `/api/dashboard/summary`  | Today's totals + 7-day data   | Yes   |

---

## 🌐 Deployment

### Frontend → Vercel

1. Push client code to GitHub
2. Import project in Vercel dashboard
3. Set root directory to `client`
4. Add environment variable: `VITE_API_BASE_URL=https://your-backend.onrender.com`
5. Deploy

### Backend → Render

1. Push server code to GitHub
2. Create a new Web Service on Render
3. Set root directory to `server`
4. Set build command: `npm install`
5. Set start command: `node server.js`
6. Add environment variables (PORT, MONGO_URI, JWT_SECRET, NODE_ENV=production)
7. Deploy

### Database → MongoDB Atlas

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user with read/write access
3. Whitelist IP addresses (or allow all: `0.0.0.0/0`)
4. Copy the connection string and set it as `MONGO_URI`

---

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ using the MERN Stack**
