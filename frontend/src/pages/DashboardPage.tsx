// pages/DashboardPage.tsx
// Protected dashboard shown after successful login

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { removeToken, getUser } from '../utils/auth';

/**
 * DashboardPage component
 * Only accessible to authenticated students (JWT verified)
 * Displays welcome message and provides logout functionality
 */
const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  // Retrieve logged-in user info from localStorage
  const user = getUser();

  /**
   * Handle logout: clear JWT token and redirect to login
   */
  const handleLogout = (): void => {
    removeToken();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <h1>🎉 Welcome, {user?.name || 'Student'}!</h1>
      <p>You have successfully logged in using JWT Authentication.</p>
      <p>
        <strong>Email:</strong> {user?.email}
      </p>
      <button className="btn-logout" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default DashboardPage;
