// FILE: server/models/HealthRecord.js
const mongoose = require('mongoose');

const healthRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  date: {
    type: Date,
    default: Date.now,
  },
  waterIntake: {
    type: Number,
    default: 0,
    min: [0, 'Water intake cannot be negative'],
  },
  calories: {
    type: Number,
    default: 0,
    min: [0, 'Calories cannot be negative'],
  },
  steps: {
    type: Number,
    default: 0,
    min: [0, 'Steps cannot be negative'],
  },
  workoutType: {
    type: String,
    default: 'None',
    trim: true,
  },
  workoutMinutes: {
    type: Number,
    default: 0,
    min: [0, 'Workout minutes cannot be negative'],
  },
  notes: {
    type: String,
    default: '',
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for fast user-based queries
healthRecordSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model('HealthRecord', healthRecordSchema);
