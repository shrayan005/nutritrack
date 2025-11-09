import React, { useState } from 'react';
import Navbar from './Navbar';
import AddMealModal from './AddMealModal';

function MealsPage({ navigateTo, meals, addMeal, deleteMeal, calorieTarget }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const filteredMeals = meals.filter(m => m.date === selectedDate);
  
  const mealsByType = {
    breakfast: filteredMeals.filter(m => m.type === 'breakfast'),
    lunch: filteredMeals.filter(m => m.type === 'lunch'),
    dinner: filteredMeals.filter(m => m.type === 'dinner'),
    snack: filteredMeals.filter(m => m.type === 'snack')
  };

  const totalCalories = filteredMeals.reduce((sum, m) => sum + m.calories, 0);

  const MealSection = ({ title, meals, emoji }) => (
    <div className="meal-section">
      <h3>{emoji} {title}</h3>
      {meals.length === 0 ? (
        <p className="no-meals">No meals logged</p>
      ) : (
        <div className="meals-list">
          {meals.map(meal => (
            <div key={meal.id} className="meal-card">
              <div className="meal-info">
                <h4>{meal.name}</h4>
                <p className="meal-time">{meal.time}</p>
              </div>
              <div className="meal-macros">
                <span className="meal-calories">{meal.calories} cal</span>
                <span className="meal-macro">P: {meal.protein}g</span>
                <span className="meal-macro">C: {meal.carbs}g</span>
                <span className="meal-macro">F: {meal.fat}g</span>
              </div>
              <button 
                className="delete-meal-btn"
                onClick={() => deleteMeal(meal.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="page-container">
      <Navbar currentPage="meals" navigateTo={navigateTo} onLogout={() => navigateTo('landing')} />
      
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">Meals</h1>
          <div className="page-actions">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="date-picker"
            />
            <button className="btn" onClick={() => setShowModal(true)}>
              + Add Meal
            </button>
          </div>
        </div>

        <div className="meals-summary">
          <div className="summary-item">
            <span className="summary-label">Total Calories</span>
            <span className="summary-value">{totalCalories} / {calorieTarget}</span>
          </div>
        </div>

        <div className="meals-content">
          <MealSection title="Breakfast" meals={mealsByType.breakfast} emoji="🍳" />
          <MealSection title="Lunch" meals={mealsByType.lunch} emoji="🥗" />
          <MealSection title="Dinner" meals={mealsByType.dinner} emoji="🍽️" />
          <MealSection title="Snacks" meals={mealsByType.snack} emoji="🍎" />
        </div>
      </div>

      {showModal && (
        <AddMealModal
          onClose={() => setShowModal(false)}
          onSave={addMeal}
        />
      )}
    </div>
  );
}

export default MealsPage;