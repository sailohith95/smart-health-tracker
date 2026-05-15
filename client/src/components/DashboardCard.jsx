// FILE: client/src/components/DashboardCard.jsx
import React from 'react';

const DashboardCard = ({ title, value, icon: Icon, color = 'primary', unit = '' }) => {
  const colorMap = {
    primary: {
      bg: 'bg-primary-50',
      icon: 'text-primary-600',
      border: 'border-primary-100',
    },
    blue: {
      bg: 'bg-blue-50',
      icon: 'text-blue-600',
      border: 'border-blue-100',
    },
    green: {
      bg: 'bg-emerald-50',
      icon: 'text-emerald-600',
      border: 'border-emerald-100',
    },
    orange: {
      bg: 'bg-orange-50',
      icon: 'text-orange-600',
      border: 'border-orange-100',
    },
    purple: {
      bg: 'bg-purple-50',
      icon: 'text-purple-600',
      border: 'border-purple-100',
    },
  };

  const colors = colorMap[color] || colorMap.primary;

  return (
    <div className={`bg-white rounded-xl shadow-md p-6 border ${colors.border} hover:shadow-lg transition-shadow duration-300 animate-fadeIn`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-800">
            {value !== null && value !== undefined ? value.toLocaleString() : '—'}
            {unit && <span className="text-base font-medium text-gray-400 ml-1">{unit}</span>}
          </p>
        </div>
        <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center`}>
          {Icon && <Icon className={`${colors.icon}`} size={24} />}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
