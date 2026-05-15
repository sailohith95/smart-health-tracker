// FILE: client/src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import HealthChart from '../components/HealthChart';
import Loader from '../components/Loader';
import getHealthSuggestions from '../utils/healthSuggestions';
import {
  FiZap,
  FiDroplet,
  FiNavigation,
  FiClock,
  FiCalendar,
  FiArrowRight,
} from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get('/api/dashboard/summary');
        setDashboardData(response.data);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
        setError('Failed to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const today = dashboardData?.today || { calories: 0, waterIntake: 0, steps: 0, workoutMinutes: 0 };
  const hasRecordToday = dashboardData?.today
    ? today.calories > 0 || today.waterIntake > 0 || today.steps > 0 || today.workoutMinutes > 0
    : false;

  const suggestions = getHealthSuggestions(today, hasRecordToday);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="pt-16 lg:pl-64">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.name?.split(' ')[0]}!
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Here&apos;s your health summary for today
              </p>
            </div>
            <button
              onClick={() => navigate('/add-record')}
              className="mt-4 sm:mt-0 px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200 shadow-md flex items-center gap-2"
            >
              <FiCalendar size={16} />
              Log Today&apos;s Record
            </button>
          </div>

          {loading ? (
            <Loader message="Loading your dashboard..." />
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-sm">
              {error}
            </div>
          ) : (
            <div className="space-y-8 animate-fadeIn">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard
                  title="Calories"
                  value={today.calories}
                  icon={FiZap}
                  color="orange"
                  unit="kcal"
                />
                <DashboardCard
                  title="Water Intake"
                  value={today.waterIntake}
                  icon={FiDroplet}
                  color="blue"
                  unit="ml"
                />
                <DashboardCard
                  title="Steps"
                  value={today.steps}
                  icon={FiNavigation}
                  color="green"
                />
                <DashboardCard
                  title="Workout"
                  value={today.workoutMinutes}
                  icon={FiClock}
                  color="purple"
                  unit="min"
                />
              </div>

              {/* Chart */}
              <HealthChart data={dashboardData?.chartData || []} />

              {/* Bottom Grid: Suggestions + Latest Records */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* AI Suggestions */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="text-xl">🤖</span>
                    Smart Suggestions
                  </h3>
                  <div className="space-y-3">
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        className={`flex items-start gap-3 px-4 py-3 rounded-lg text-sm ${
                          suggestion.type === 'warning'
                            ? 'bg-amber-50 text-amber-800 border border-amber-100'
                            : suggestion.type === 'success'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                            : 'bg-blue-50 text-blue-800 border border-blue-100'
                        }`}
                      >
                        <span className="text-lg flex-shrink-0 mt-0.5">{suggestion.icon}</span>
                        <p className="leading-relaxed">{suggestion.message}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Latest Records */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Latest Records</h3>
                    <button
                      onClick={() => navigate('/history')}
                      className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                    >
                      View All <FiArrowRight size={14} />
                    </button>
                  </div>
                  {dashboardData?.latestRecords?.length > 0 ? (
                    <div className="space-y-3">
                      {dashboardData.latestRecords.map((record) => (
                        <div
                          key={record._id}
                          className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg border border-gray-100"
                        >
                          <div>
                            <p className="text-sm font-medium text-gray-700">
                              {new Date(record.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              {record.calories} kcal · {record.steps} steps · {record.waterIntake}ml water
                            </p>
                          </div>
                          <span className="text-xs font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                            {record.workoutMinutes} min workout
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-8">
                      No records yet. Start tracking today!
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
