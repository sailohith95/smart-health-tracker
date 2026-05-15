// FILE: client/src/utils/healthSuggestions.js

/**
 * Generate smart health suggestions based on today's health data.
 * Rule-based AI-like engine that provides actionable advice.
 *
 * @param {Object} data - Today's health summary
 * @param {number} data.calories - Total calories consumed
 * @param {number} data.waterIntake - Total water intake in ml
 * @param {number} data.steps - Total steps taken
 * @param {number} data.workoutMinutes - Total workout minutes
 * @param {boolean} hasRecordToday - Whether any record exists for today
 * @returns {Array<{type: string, message: string, icon: string}>} Array of suggestions
 */
const getHealthSuggestions = (data, hasRecordToday = true) => {
  const suggestions = [];

  // No record logged today
  if (!hasRecordToday || (!data.calories && !data.waterIntake && !data.steps && !data.workoutMinutes)) {
    suggestions.push({
      type: 'info',
      message: 'No health data logged today. Start tracking to see personalized suggestions!',
      icon: '📝',
    });
    return suggestions;
  }

  // Water intake checks
  if (data.waterIntake < 2000) {
    suggestions.push({
      type: 'warning',
      message: 'Your water intake is below the recommended 2 litres. Drink more water today.',
      icon: '💧',
    });
  } else {
    suggestions.push({
      type: 'success',
      message: 'Great job staying hydrated! Your water intake is on track.',
      icon: '✅',
    });
  }

  // Step count checks
  if (data.steps < 5000) {
    suggestions.push({
      type: 'warning',
      message: 'Your step count is low. Try a short walk to reach 10,000 steps.',
      icon: '🚶',
    });
  } else if (data.steps >= 10000) {
    suggestions.push({
      type: 'success',
      message: 'Amazing! You have reached 10,000 steps today. Keep it up!',
      icon: '🏆',
    });
  }

  // Calorie checks
  if (data.calories > 2500) {
    suggestions.push({
      type: 'warning',
      message: 'Your calorie intake is above average. Consider lighter meals.',
      icon: '🍽️',
    });
  } else if (data.calories < 1200 && data.calories > 0) {
    suggestions.push({
      type: 'warning',
      message: 'Your calorie intake seems very low. Ensure you are eating enough.',
      icon: '⚠️',
    });
  } else if (data.calories >= 1200 && data.calories <= 2500) {
    suggestions.push({
      type: 'success',
      message: 'Your calorie intake is within a healthy range. Well done!',
      icon: '🥗',
    });
  }

  // Workout checks
  if (data.workoutMinutes < 20) {
    suggestions.push({
      type: 'warning',
      message: 'Try to get at least 30 minutes of exercise today.',
      icon: '🏋️',
    });
  } else if (data.workoutMinutes >= 60) {
    suggestions.push({
      type: 'success',
      message: 'Excellent workout today! Keep up the great consistency.',
      icon: '💪',
    });
  } else {
    suggestions.push({
      type: 'success',
      message: 'Good workout session! Try to aim for 60 minutes for maximum benefits.',
      icon: '🏃',
    });
  }

  // Check if all values are in healthy range
  const allHealthy =
    data.waterIntake >= 2000 &&
    data.steps >= 5000 &&
    data.calories >= 1200 &&
    data.calories <= 2500 &&
    data.workoutMinutes >= 20;

  if (allHealthy) {
    suggestions.push({
      type: 'success',
      message: 'You are on track today. Keep up the healthy habits!',
      icon: '🌟',
    });
  }

  return suggestions;
};

export default getHealthSuggestions;
