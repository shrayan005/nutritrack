import React from 'react';
import Navbar from './Navbar';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function CoachPage({ navigateTo, weightLogs, meals, calorieTarget, updateUserData }) {
  const recentWeightChange = weightLogs.length >= 7 
    ? weightLogs[weightLogs.length - 1].weight - weightLogs[weightLogs.length - 7].weight
    : 0;

  const avgDailyCalories = meals.reduce((sum, m) => sum + m.calories, 0) / 7;

  const generateFeedback = () => {
    if (recentWeightChange < -0.7) {
      return {
        message: "You're losing weight faster than expected. Consider increasing your daily calorie target by 100-200 calories to ensure sustainable progress.",
        suggestion: 200,
        type: 'warning'
      };
    } else if (recentWeightChange > 0.5) {
      return {
        message: "Your weight has increased. You may want to reduce your daily calorie target by 100-200 calories.",
        suggestion: -200,
        type: 'warning'
      };
    } else if (Math.abs(avgDailyCalories - calorieTarget) > 300) {
      return {
        message: "There's a significant gap between your target and actual calorie intake. Try to stay closer to your target for better results.",
        suggestion: 0,
        type: 'info'
      };
    } else {
      return {
        message: "Great job! You're making steady progress. Keep up the consistent tracking and you'll reach your goals.",
        suggestion: 0,
        type: 'success'
      };
    }
  };

  const feedback = generateFeedback();

  const calorieComparison = meals.reduce((acc, meal) => {
    if (!acc[meal.date]) {
      acc[meal.date] = 0;
    }
    acc[meal.date] += meal.calories;
    return acc;
  }, {});

  const comparisonData = Object.keys(calorieComparison).map(date => ({
    date,
    actual: calorieComparison[date],
    target: calorieTarget
  })).slice(-7);

  const applyChange = () => {
    if (feedback.suggestion !== 0) {
      const newTarget = calorieTarget + feedback.suggestion;
      updateUserData({ calorieTarget: newTarget });
      alert(`Calorie target updated to ${newTarget} calories!`);
    }
  };

  return (
    <div className="page-container">
      <Navbar currentPage="coach" navigateTo={navigateTo} onLogout={() => navigateTo('landing')} />
      
      <div className="page-content">
        <h1 className="page-title">AI Coach</h1>

        <div className="coach-grid">
          <div className={`card coach-feedback-card ${feedback.type}`}>
            <h2>🤖 Coach Feedback</h2>
            <p className="coach-feedback-text">{feedback.message}</p>
            {feedback.suggestion !== 0 && (
              <div className="coach-suggestion">
                <p><strong>Suggested Change:</strong> {feedback.suggestion > 0 ? '+' : ''}{feedback.suggestion} calories/day</p>
                <button className="btn" onClick={applyChange}>
                  Apply Suggested Change
                </button>
              </div>
            )}
          </div>

          <div className="card stats-card">
            <h2>Weekly Summary</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Weight Change (7 days)</span>
                <span className={`stat-value ${recentWeightChange < 0 ? 'positive' : ''}`}>
                  {recentWeightChange > 0 ? '+' : ''}{recentWeightChange.toFixed(1)} kg
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Avg Daily Calories</span>
                <span className="stat-value">{Math.round(avgDailyCalories)} cal</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Current Target</span>
                <span className="stat-value">{calorieTarget} cal</span>
              </div>
            </div>
          </div>

          <div className="card chart-card">
            <h2>Recent Weight Change</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weightLogs.slice(-14)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="weight" stroke="#000000" strokeWidth={2} name="Weight (kg)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card chart-card">
            <h2>Calories vs Target</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="actual" fill="#000000" name="Actual" />
                <Bar dataKey="target" fill="#cccccc" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoachPage;