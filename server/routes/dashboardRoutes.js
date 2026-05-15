// FILE: server/routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();
const { getDashboardSummary } = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

// GET /api/dashboard/summary — Today's totals + 7-day chart data (protected)
router.get('/summary', protect, getDashboardSummary);

module.exports = router;
