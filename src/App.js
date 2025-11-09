import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import Dashboard from './components/Dashboard';
import MealsPage from './components/MealsPage';
import ProgressPage from './components/ProgressPage';
import CoachPage from './components/CoachPage';
import HabitsPage from './components/HabitsPage';
import ProfilePage from './components/ProfilePage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [userData, setUserData] = useState({
    name: 'User',
    email: 'user@example.com',
    age: 25,
    gender: 'male',
    height: 175,
    weight: 70,
    goalWeight: 65,
    activityLevel: 'moderately',
    goal: 'lose',
    rate: 'moderate',
    calorieTarget: 2000
  });

  const generateHabitLogs = () => {
    const logs = {};
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      logs[dateStr] = Math.random() > 0.3;
    }
    return logs;
  };

  const [meals, setMeals] = useState([
    { id: 1, type: 'breakfast', name: 'Oatmeal with Berries', calories: 350, protein: 12, carbs: 58, fat: 8, time: '08:30', date: '2024-11-09' },
    { id: 2, type: 'lunch', name: 'Grilled Chicken Salad', calories: 450, protein: 35, carbs: 25, fat: 20, time: '12:30', date: '2024-11-09' },
    { id: 3, type: 'dinner', name: 'Salmon with Rice', calories: 550, protein: 40, carbs: 45, fat: 18, time: '19:00', date: '2024-11-09' },
    { id: 4, type: 'snack', name: 'Greek Yogurt', calories: 150, protein: 15, carbs: 12, fat: 3, time: '15:00', date: '2024-11-09' }
  ]);

  const [weightLogs, setWeightLogs] = useState([
    { date: '2024-11-03', weight: 72 },
    { date: '2024-11-04', weight: 71.8 },
    { date: '2024-11-05', weight: 71.5 },
    { date: '2024-11-06', weight: 71.3 },
    { date: '2024-11-07', weight: 71 },
    { date: '2024-11-08', weight: 70.8 },
    { date: '2024-11-09', weight: 70 }
  ]);

  const [habits, setHabits] = useState([
    { id: 1, name: 'Drink 8 glasses of water', logs: generateHabitLogs() },
    { id: 2, name: 'Exercise 30 minutes', logs: generateHabitLogs() },
    { id: 3, name: 'Log all meals', logs: generateHabitLogs() }
  ]);

  const navigateTo = (page, data = null) => {
    setCurrentPage(page);
    if (data) {
      setUserData(prev => ({ ...prev, ...data }));
    }
  };

  const addMeal = (meal) => {
    setMeals(prev => [...prev, { ...meal, id: Date.now() }]);
  };

  const deleteMeal = (id) => {
    setMeals(prev => prev.filter(m => m.id !== id));
  };

  const addWeight = (weight) => {
    const today = new Date().toISOString().split('T')[0];
    setWeightLogs(prev => [...prev, { date: today, weight }]);
    setUserData(prev => ({ ...prev, weight }));
  };

  const updateUserData = (data) => {
    setUserData(prev => ({ ...prev, ...data }));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage navigateTo={navigateTo} />;
      case 'login':
        return <LoginPage navigateTo={navigateTo} />;
      case 'signup':
        return <SignupPage navigateTo={navigateTo} />;
      case 'dashboard':
        return <Dashboard 
          navigateTo={navigateTo} 
          userData={userData}
          meals={meals}
          weightLogs={weightLogs}
          addMeal={addMeal}
          addWeight={addWeight}
        />;
      case 'meals':
        return <MealsPage 
          navigateTo={navigateTo}
          meals={meals}
          addMeal={addMeal}
          deleteMeal={deleteMeal}
          calorieTarget={userData.calorieTarget}
        />;
      case 'progress':
        return <ProgressPage 
          navigateTo={navigateTo}
          meals={meals}
          weightLogs={weightLogs}
          calorieTarget={userData.calorieTarget}
        />;
      case 'coach':
        return <CoachPage 
          navigateTo={navigateTo}
          weightLogs={weightLogs}
          meals={meals}
          calorieTarget={userData.calorieTarget}
          updateUserData={updateUserData}
        />;
      case 'habits':
        return <HabitsPage 
          navigateTo={navigateTo}
          habits={habits}
          setHabits={setHabits}
        />;
      case 'profile':
        return <ProfilePage 
          navigateTo={navigateTo}
          userData={userData}
          updateUserData={updateUserData}
        />;
      default:
        return <LandingPage navigateTo={navigateTo} />;
    }
  };

  return <div className="app">{renderPage()}</div>;
}

export default App;
