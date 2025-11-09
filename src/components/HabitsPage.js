import React, { useState } from 'react';
import Navbar from './Navbar';

function HabitsPage({ navigateTo, habits, setHabits }) {
  const [showModal, setShowModal] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');

  const generateLast30Days = () => {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const days = generateLast30Days();

  const toggleHabit = (habitId, date) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        return {
          ...habit,
          logs: {
            ...habit.logs,
            [date]: !habit.logs[date]
          }
        };
      }
      return habit;
    }));
  };

  const calculateStreak = (logs) => {
    let streak = 0;
    const sortedDates = Object.keys(logs).sort().reverse();
    
    for (const date of sortedDates) {
      if (logs[date]) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const addHabit = () => {
    if (newHabitName.trim()) {
      const newHabit = {
        id: Date.now(),
        name: newHabitName,
        logs: {}
      };
      setHabits(prev => [...prev, newHabit]);
      setNewHabitName('');
      setShowModal(false);
    }
  };

  return (
    <div className="page-container">
      <Navbar currentPage="habits" navigateTo={navigateTo} onLogout={() => navigateTo('landing')} />
      
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">Habits</h1>
          <button className="btn" onClick={() => setShowModal(true)}>
            + Add Habit
          </button>
        </div>

        <div className="habits-content">
          {habits.map(habit => {
            const streak = calculateStreak(habit.logs);
            const completionRate = (Object.values(habit.logs).filter(Boolean).length / 30 * 100).toFixed(0);

            return (
              <div key={habit.id} className="card habit-card">
                <div className="habit-header">
                  <h3>{habit.name}</h3>
                  <div className="habit-stats">
                    <span className="habit-streak">🔥 {streak} day streak</span>
                    <span className="habit-completion">{completionRate}% complete</span>
                  </div>
                </div>
                <div className="habit-grid-large">
                  {days.map(date => (
                    <div
                      key={date}
                      className={`habit-cell-large ${habit.logs[date] ? 'completed' : ''}`}
                      onClick={() => toggleHabit(habit.id, date)}
                      title={date}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content small" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Habit</h2>
            <form onSubmit={(e) => { e.preventDefault(); addHabit(); }} className="modal-form">
              <div className="form-group">
                <label>Habit Name</label>
                <input
                  type="text"
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="e.g., Drink 8 glasses of water"
                  required
                  autoFocus
                />
              </div>

              <div className="modal-buttons">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn">
                  Add Habit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default HabitsPage;