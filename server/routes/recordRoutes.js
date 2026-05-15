// FILE: server/routes/recordRoutes.js
const express = require('express');
const router = express.Router();
const {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
} = require('../controllers/recordController');
const { protect } = require('../middleware/authMiddleware');

// All record routes are protected
router.route('/').get(protect, getRecords).post(protect, createRecord);
router.route('/:id').put(protect, updateRecord).delete(protect, deleteRecord);

module.exports = router;
