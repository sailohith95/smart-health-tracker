// FILE: client/src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHeart,
  FiActivity,
  FiDroplet,
  FiTarget,
  FiTrendingUp,
  FiShield,
  FiArrowRight,
} from 'react-icons/fi';

const features = [
  {
    icon: FiActivity,
    title: 'Track Daily Metrics',
    description: 'Log calories, water intake, steps, and workouts with an intuitive interface.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: FiTrendingUp,
    title: 'Visual Analytics',
    description: 'Interactive charts show your 7-day health trends at a glance.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    icon: FiTarget,
    title: 'Smart Suggestions',
    description: 'AI-powered recommendations based on your daily health patterns.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: FiDroplet,
    title: 'Hydration Tracking',
    description: 'Monitor your daily water intake and stay on top of hydration goals.',
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
  },
  {
    icon: FiHeart,
    title: 'Workout Logging',
    description: 'Record workout type and duration to maintain your fitness routine.',
    color: 'text-red-500',
    bg: 'bg-red-50',
  },
  {
    icon: FiShield,
    title: 'Secure & Private',
    description: 'Your health data is encrypted and accessible only to you.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
];

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-primary-50">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
              <FiHeart className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-gray-800">
              Health<span className="text-primary-600">Tracker</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200 shadow-md hover:shadow-lg"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <div className="text-center max-w-3xl mx-auto animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 text-primary-700 text-xs font-semibold rounded-full mb-6 border border-primary-100">
            <FiActivity size={14} />
            <span>Your Personal Health Companion</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Take Control of Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
              Health Journey
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-500 leading-relaxed mb-10 max-w-2xl mx-auto">
            Track your daily calories, water intake, steps, and workouts. Get smart AI-powered
            suggestions to improve your health habits — all in one beautiful dashboard.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
            >
              Start Tracking Free
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:border-primary-300 hover:text-primary-600 transition-all duration-200 shadow-sm"
            >
              I have an account
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything You Need</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            A comprehensive health tracking solution designed to help you build and maintain
            healthy habits every day.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4`}>
                <feature.icon className={feature.color} size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FiHeart className="text-primary-600" size={18} />
              <span className="text-sm font-semibold text-gray-700">Smart Health Tracker</span>
            </div>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} Smart Health Tracker. Built with the MERN Stack.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
