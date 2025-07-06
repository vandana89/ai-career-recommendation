// src/pages/Welcome.js
import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-8">
      <div className="bg-white rounded-xl shadow-xl p-10 text-center max-w-xl w-full">
        <h1 className="text-4xl font-bold text-indigo-700 mb-4">🎓 Welcome to Career PathFinder</h1>
        <p className="text-gray-700 text-lg mb-6">
          Your AI-powered guide to choosing the right career based on your strengths and skills!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/login">
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
              Login
            </button>
          </Link>
          <Link to="/register">
            <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">
              Register
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
