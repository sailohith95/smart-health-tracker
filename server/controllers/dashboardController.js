// FILE: server/controllers/dashboardController.js
const HealthRecord = require('../models/HealthRecord');

// @desc    Get dashboard summary — today's totals + last 7 days data
// @route   GET /api/dashboard/summary
// @access  Private
const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    // Calculate today's date range (start of day to end of day)
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

    // Calculate 7 days ago
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    // Get today's records
    const todayRecords = await HealthRecord.find({
      userId,
      date: { $gte: todayStart, $lte: todayEnd },
    });

    // Aggregate today's totals
    const todaySummary = {
      calories: 0,
      waterIntake: 0,
      steps: 0,
      workoutMinutes: 0,
    };

    todayRecords.forEach((record) => {
      todaySummary.calories += record.calories || 0;
      todaySummary.waterIntake += record.waterIntake || 0;
      todaySummary.steps += record.steps || 0;
      todaySummary.workoutMinutes += record.workoutMinutes || 0;
    });

    // Get last 7 days records
    const weekRecords = await HealthRecord.find({
      userId,
      date: { $gte: sevenDaysAgo, $lte: todayEnd },
    }).sort({ date: 1 });

    // Group records by day for chart data
    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date();
      day.setDate(day.getDate() - i);
      const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, 0, 0, 0);
      const dayEnd = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 23, 59, 59, 999);

      const dayRecords = weekRecords.filter((r) => {
        const recordDate = new Date(r.date);
        return recordDate >= dayStart && recordDate <= dayEnd;
      });

      const dayData = {
        date: dayStart.toISOString().split('T')[0],
        label: dayStart.toLocaleDateString('en-US', { weekday: 'short' }),
        calories: 0,
        waterIntake: 0,
        steps: 0,
        workoutMinutes: 0,
      };

      dayRecords.forEach((r) => {
        dayData.calories += r.calories || 0;
        dayData.waterIntake += r.waterIntake || 0;
        dayData.steps += r.steps || 0;
        dayData.workoutMinutes += r.workoutMinutes || 0;
      });

      chartData.push(dayData);
    }

    // Get latest 3 records
    const latestRecords = await HealthRecord.find({ userId })
      .sort({ date: -1 })
      .limit(3);

    res.status(200).json({
      today: todaySummary,
      chartData,
      latestRecords,
    });
  } catch (error) {
    console.error('Dashboard summary error:', error.message);
    res.status(500).json({ message: 'Server error fetching dashboard data' });
  }
};

module.exports = { getDashboardSummary };
