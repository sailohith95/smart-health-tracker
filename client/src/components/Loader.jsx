// FILE: client/src/components/Loader.jsx
import React from 'react';
import { FiLoader } from 'react-icons/fi';

const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] animate-fadeIn">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary-600 rounded-full border-t-transparent loader-spin"></div>
      </div>
      <p className="mt-4 text-sm font-medium text-gray-500">{message}</p>
    </div>
  );
};

export default Loader;
