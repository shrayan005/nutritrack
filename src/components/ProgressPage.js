import React, { useState } from 'react';
import Navbar from './Navbar';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function ProgressPage({ navigateTo, meals, weightLogs, calorieTarget }) {
  const [dateRange, setDateRange] = useState('7');

  const filterByDays = (data, days) => {
    return data.slice(-parseInt(days));
  };

  const calorieData = {};
  meals.forEach(meal => {
    if (!calorieData[meal.date]) {
      calorieData[meal.date] = 0;
    }
    calorieData[meal.date] += meal.calories;
  });

  const calorieChartData = Object.keys(calorieData)
    .map(date => ({
      date,
      calories: calorieData[date],
      target: calorieTarget
    }))
    .slice(-parseInt(dateRange));

  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = meals.reduce((sum, m) => sum + m.fat, 0);

  const macroData = [
    { name: 'Protein', value: totalProtein, color: '#4CAF50' },
    { name: 'Carbs', value: totalCarbs, color: '#2196F3' },
    { name: 'Fat', value: totalFat, color: '#FF9800' }
  ];

  const exportData = () => {
    const csvContent = [
      ['Date', 'Weight', 'Calories'],
      ...weightLogs.map(log => [
        log.date,
        log.weight,
        calorieData[log.date] || 0
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nutritrack_data.csv';
    a.click();
  };

  return (
    <div className="page-container">
      <Navbar currentPage="progress" navigateTo={navigateTo} onLogout={() => navigateTo('landing')} />
      
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">Progress</h1>
          <div className="page-actions">
            <select 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
              className="date-range-picker"
            >
              <option value="7">Last 7 days</option>
              <option value="14">Last 14 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
            <button className="btn" onClick={exportData}>
              📥 Export CSV
            </button>
          </div>
        </div>

        <div className="progress-grid">
          <div className="card chart-card">
            <h2>Weight Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={filterByDays(weightLogs, dateRange)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="weight" stroke="#000000" strokeWidth={2} name="Weight (kg)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card chart-card">
            <h2>Daily Calories</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={calorieChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="calories" fill="#000000" name="Calories" />
                <Bar dataKey="target" fill="#cccccc" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card chart-card">
            <h2>Macro Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="macro-totals">
              <div className="macro-total-item">
                <span style={{color: '#4CAF50'}}>●</span> Protein: {totalProtein.toFixed(1)}g
              </div>
              <div className="macro-total-item">
                <span style={{color: '#2196F3'}}>●</span> Carbs: {totalCarbs.toFixed(1)}g
              </div>
              <div className="macro-total-item">
                <span style={{color: '#FF9800'}}>●</span> Fat: {totalFat.toFixed(1)}g
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgressPage;