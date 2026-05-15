// FILE: server/controllers/recordController.js
const HealthRecord = require('../models/HealthRecord');

// @desc    Get all records for logged-in user
// @route   GET /api/records
// @access  Private
const getRecords = async (req, res) => {
  try {
    const records = await HealthRecord.find({ userId: req.user._id }).sort({ date: -1 });
    res.status(200).json(records);
  } catch (error) {
    console.error('Get records error:', error.message);
    res.status(500).json({ message: 'Server error fetching records' });
  }
};

// @desc    Create a new health record
// @route   POST /api/records
// @access  Private
const createRecord = async (req, res) => {
  try {
    const { date, waterIntake, calories, steps, workoutType, workoutMinutes, notes } = req.body;

    const record = await HealthRecord.create({
      userId: req.user._id,
      date: date || Date.now(),
      waterIntake: waterIntake || 0,
      calories: calories || 0,
      steps: steps || 0,
      workoutType: workoutType || 'None',
      workoutMinutes: workoutMinutes || 0,
      notes: notes || '',
    });

    res.status(201).json(record);
  } catch (error) {
    console.error('Create record error:', error.message);
    res.status(500).json({ message: 'Server error creating record' });
  }
};

// @desc    Update a record by ID
// @route   PUT /api/records/:id
// @access  Private
const updateRecord = async (req, res) => {
  try {
    const record = await HealthRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Ensure user owns this record
    if (record.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this record' });
    }

    const updatedRecord = await HealthRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedRecord);
  } catch (error) {
    console.error('Update record error:', error.message);
    res.status(500).json({ message: 'Server error updating record' });
  }
};

// @desc    Delete a record by ID
// @route   DELETE /api/records/:id
// @access  Private
const deleteRecord = async (req, res) => {
  try {
    const record = await HealthRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Ensure user owns this record
    if (record.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this record' });
    }

    await HealthRecord.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Record deleted successfully', id: req.params.id });
  } catch (error) {
    console.error('Delete record error:', error.message);
    res.status(500).json({ message: 'Server error deleting record' });
  }
};

module.exports = { getRecords, createRecord, updateRecord, deleteRecord };
