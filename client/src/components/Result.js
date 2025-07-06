import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Result = () => {
  const [career, setCareer] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('careerResult');
    if (!stored) {
      navigate('/dashboard');
    } else {
      setCareer(stored);
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-300 to-teal-600 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-lg text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">🎉 Your Ideal Career Path</h2>
        <p className="text-xl text-gray-700 mb-8">
          Based on your answers, we recommend you to explore a career as a:
        </p>
        <p className="text-2xl font-semibold text-teal-700 mb-10">{career}</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition"
        >
          🔁 Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Result;
