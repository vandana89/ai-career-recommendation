import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) return navigate('/');
      try {
        const res = await API.get('/user/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData(res.data);
      } catch (err) {
        localStorage.removeItem('token');
        navigate('/');
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-600 flex flex-col items-center justify-center text-white px-4">
      <div className="bg-white text-gray-800 rounded-xl shadow-xl p-8 w-full max-w-md text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to Your Dashboard</h2>
        {userData ? (
          <>
            <p className="text-lg mb-2">👋 Hello, <span className="font-semibold">{userData.message}</span></p>
            <p className="text-sm text-gray-600 mb-6">Role: <strong>{userData.role}</strong></p>
            <button
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg hover:opacity-90 mb-4"
              onClick={() => navigate('/quiz')}
            >
              🎯 Start Career Quiz
            </button>
            
            <Link to="/analyze-resume">
             <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
                   📄 Analyze Resume
             </button>
            </Link>

            <button
              onClick={handleLogout}
              className="w-full bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
            >
              🚪 Logout
            </button>
          </>
        ) : (
          <p>Loading user...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
