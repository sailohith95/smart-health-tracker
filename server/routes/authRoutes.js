// FILE: server/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/auth/register — Register new user
router.post('/register', registerUser);

// POST /api/auth/login — Login & return JWT
router.post('/login', loginUser);

// GET /api/auth/me — Get logged-in user profile (protected)
router.get('/me', protect, getMe);

module.exports = router;
