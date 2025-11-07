import React from 'react';

function Dashboard({ navigateTo, userData }) {
  const userName = userData?.name || 'User';
  const calorieTarget = userData?.calorieTarget || 2000;

  const handleLogout = () => {
    navigateTo('landing');
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <h1>Welcome, {userName}!</h1>
        <div className="calorie-display">
          <h2>Your Daily Calorie Target:</h2>
          <p className="calorie-number">{calorieTarget} kcal</p>
        </div>
        <button onClick={handleLogout} className="btn logout-btn">Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;

