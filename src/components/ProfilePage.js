import React, { useState } from 'react';
import Navbar from './Navbar';

function ProfilePage({ navigateTo, userData, updateUserData }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState(userData);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateCalories = () => {
    const { weight, height, age, gender, activityLevel, goal, rate } = formData;
    
    let bmr;
    if (gender === 'male') {
      bmr = (10 * parseFloat(weight)) + (6.25 * parseFloat(height)) - (5 * parseFloat(age)) + 5;
    } else {
      bmr = (10 * parseFloat(weight)) + (6.25 * parseFloat(height)) - (5 * parseFloat(age)) - 161;
    }

    const activityMultipliers = {
      'sedentary': 1.2,
      'lightly': 1.375,
      'moderately': 1.55,
      'very': 1.725
    };

    let tdee = bmr * activityMultipliers[activityLevel];

    if (goal === 'lose') {
      const deficits = { 'slow': 250, 'moderate': 500, 'aggressive': 750 };
      tdee -= deficits[rate];
    } else if (goal === 'gain') {
      const surpluses = { 'slow': 250, 'moderate': 500, 'aggressive': 750 };
      tdee += surpluses[rate];
    }

    return Math.round(tdee);
  };

  const handleSave = () => {
    const newCalorieTarget = calculateCalories();
    updateUserData({ ...formData, calorieTarget: newCalorieTarget });
    alert('Profile updated successfully!');
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(userData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nutritrack_profile.json';
    a.click();
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure? This will log you out.')) {
      alert('Account deleted');
      navigateTo('landing');
    }
  };

  return (
    <div className="page-container">
      <Navbar currentPage="profile" navigateTo={navigateTo} onLogout={() => navigateTo('landing')} />
      
      <div className="page-content">
        <h1 className="page-title">Profile & Settings</h1>

        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Profile Info
          </button>
          <button 
            className={`tab ${activeTab === 'goals' ? 'active' : ''}`}
            onClick={() => setActiveTab('goals')}
          >
            Goals
          </button>
          <button 
            className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'profile' && (
            <div className="card profile-form">
              <h2>Personal Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Height (cm)</label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Current Weight (kg)</label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    step="0.1"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Activity Level</label>
                <select name="activityLevel" value={formData.activityLevel} onChange={handleChange}>
                  <option value="sedentary">Sedentary</option>
                  <option value="lightly">Lightly Active</option>
                  <option value="moderately">Moderately Active</option>
                  <option value="very">Very Active</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="card profile-form">
              <h2>Goals & Targets</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>Goal</label>
                  <select name="goal" value={formData.goal} onChange={handleChange}>
                    <option value="lose">Lose Weight</option>
                    <option value="maintain">Maintain Weight</option>
                    <option value="gain">Gain Weight</option>
                  </select>
                </div>
                {formData.goal !== 'maintain' && (
                  <div className="form-group">
                    <label>Rate</label>
                    <select name="rate" value={formData.rate} onChange={handleChange}>
                      <option value="slow">Slow (0.25 kg/week)</option>
                      <option value="moderate">Moderate (0.5 kg/week)</option>
                      <option value="aggressive">Aggressive (0.75 kg/week)</option>
                    </select>
                  </div>
                )}
              </div>
              <div className="form-group">
                <label>Goal Weight (kg)</label>
                <input
                  type="number"
                  name="goalWeight"
                  value={formData.goalWeight}
                  onChange={handleChange}
                  step="0.1"
                />
              </div>
              <div className="info-box">
                <p><strong>Current Calorie Target:</strong> {formData.calorieTarget} cal/day</p>
                <p><strong>Calculated Target:</strong> {calculateCalories()} cal/day</p>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="card profile-form">
              <h2>Account Settings</h2>
              <div className="settings-section">
                <h3>Data Management</h3>
                <button className="btn" onClick={handleExport}>
                  📥 Export Data
                </button>
                <p className="setting-description">Download your profile and activity data as JSON</p>
              </div>
              <div className="settings-section danger">
                <h3>Danger Zone</h3>
                <button className="btn btn-danger" onClick={() => setShowDeleteConfirm(true)}>
                  🗑️ Delete Account
                </button>
                <p className="setting-description">Permanently delete your account and all data</p>
              </div>
            </div>
          )}
        </div>

        <div className="profile-actions">
          <button className="btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div className="modal-content small" onClick={(e) => e.stopPropagation()}>
            <h2>⚠️ Confirm Deletion</h2>
            <p>Are you sure you want to delete your account? This action cannot be undone.</p>
            <div className="modal-buttons">
              <button className="btn btn-secondary" onClick={() => setShowDeleteConfirm(false)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
