import React, { useState } from 'react';
import Navbar from './Navbar';
import AddMealModal from './AddMealModal';
import AddWeightModal from './AddWeightModal';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function Dashboard({ navigateTo, userData, meals, weightLogs, addMeal, addWeight }) {
  const [showMealModal, setShowMealModal] = useState(false);
  const [showWeightModal, setShowWeightModal] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const todayMeals = meals.filter(m => m.date === today);
  
  const totalCalories = todayMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = todayMeals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = todayMeals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = todayMeals.reduce((sum, m) => sum + m.fat, 0);

  const proteinGoal = Math.round(userData.calorieTarget * 0.3 / 4);
  const carbsGoal = Math.round(userData.calorieTarget * 0.4 / 4);
  const fatGoal = Math.round(userData.calorieTarget * 0.3 / 9);

  const remaining = userData.calorieTarget - totalCalories;

  const generateHabitGrid = () => {
    const grid = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const completed = Math.random() > 0.3;
      grid.push({ date: date.toISOString().split('T')[0], completed });
    }
    return grid;
  };

  const habitGrid = generateHabitGrid();

  return (
    <div className="page-container">
      <Navbar currentPage="dashboard" navigateTo={navigateTo} onLogout={() => navigateTo('landing')} />
      
      <div className="page-content">
        <h1 className="page-title">Welcome back, {userData.name}!</h1>
        
        <div className="dashboard-grid">
          <div className="card calorie-summary-card">
            <h2>Today's Calories</h2>
            <div className="calorie-summary">
              <div className="calorie-item">
                <span className="calorie-label">Consumed</span>
                <span className="calorie-value">{totalCalories}</span>
              </div>
              <div className="calorie-divider">−</div>
              <div className="calorie-item">
                <span className="calorie-label">Goal</span>
                <span className="calorie-value">{userData.calorieTarget}</span>
              </div>
              <div className="calorie-divider">=</div>
              <div className="calorie-item">
                <span className="calorie-label">Remaining</span>
                <span className={`calorie-value ${remaining < 0 ? 'negative' : ''}`}>
                  {remaining}
                </span>
              </div>
            </div>
            <div className="calorie-bar">
              <div 
                className="calorie-bar-fill" 
                style={{ width: `${Math.min((totalCalories / userData.calorieTarget) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="card macros-card">
            <h2>Macronutrients</h2>
            <div className="macro-item">
              <div className="macro-header">
                <span>Protein</span>
                <span>{totalProtein}g / {proteinGoal}g</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-bar-fill protein" 
                  style={{ width: `${Math.min((totalProtein / proteinGoal) * 100, 100)}%` }}
                />
              </div>
            </div>
            <div className="macro-item">
              <div className="macro-header">
                <span>Carbs</span>
                <span>{totalCarbs}g / {carbsGoal}g</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-bar-fill carbs" 
                  style={{ width: `${Math.min((totalCarbs / carbsGoal) * 100, 100)}%` }}
                />
              </div>
            </div>
            <div className="macro-item">
              <div className="macro-header">
                <span>Fat</span>
                <span>{totalFat}g / {fatGoal}g</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-bar-fill fat" 
                  style={{ width: `${Math.min((totalFat / fatGoal) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="card weight-chart-card">
            <h2>Weight Trend (7 Days)</h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weightLogs.slice(-7)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(date) => new Date(date).getDate()} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#000000" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card quick-actions-card">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <button className="btn" onClick={() => setShowMealModal(true)}>
                🍽️ Add Meal
              </button>
              <button className="btn" onClick={() => setShowWeightModal(true)}>
                ⚖️ Add Weight
              </button>
            </div>
          </div>

          <div className="card coach-tip-card">
            <h2>💡 Coach Tip</h2>
            <p className="coach-tip-text">
              You're on track! Keep up the consistent logging for best results.
            </p>
          </div>

          <div className="card habit-tracker-card">
            <h2>Daily Habits (Last 30 Days)</h2>
            <div className="habit-grid">
              {habitGrid.map((day, idx) => (
                <div
                  key={idx}
                  className={`habit-cell ${day.completed ? 'completed' : ''}`}
                  title={day.date}
                />
              ))}
            </div>
            <div className="habit-legend">
              <span>Less</span>
              <div className="habit-cell-demo"></div>
              <div className="habit-cell-demo completed"></div>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {showMealModal && (
        <AddMealModal
          onClose={() => setShowMealModal(false)}
          onSave={addMeal}
        />
      )}

      {showWeightModal && (
        <AddWeightModal
          onClose={() => setShowWeightModal(false)}
          onSave={addWeight}
          currentWeight={userData.weight}
        />
      )}
    </div>
  );
}

export default Dashboard;