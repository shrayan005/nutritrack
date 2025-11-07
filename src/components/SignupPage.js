import React, { useState } from 'react';

function SignupPage({ navigateTo }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    activityLevel: '',
    goal: '',
    rate: ''
  });
  const [calorieTarget, setCalorieTarget] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateCalories = () => {
    const { weight, height, age, gender, activityLevel, goal, rate } = formData;
    
    // Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
      bmr = (10 * parseFloat(weight)) + (6.25 * parseFloat(height)) - (5 * parseFloat(age)) + 5;
    } else {
      bmr = (10 * parseFloat(weight)) + (6.25 * parseFloat(height)) - (5 * parseFloat(age)) - 161;
    }

    // Activity multipliers
    const activityMultipliers = {
      'sedentary': 1.2,
      'lightly': 1.375,
      'moderately': 1.55,
      'very': 1.725
    };

    let tdee = bmr * activityMultipliers[activityLevel];

    // Goal adjustments (only if not maintaining)
    if (goal === 'lose') {
      const deficits = { 'slow': 250, 'moderate': 500, 'aggressive': 750 };
      tdee -= deficits[rate];
    } else if (goal === 'gain') {
      const surpluses = { 'slow': 250, 'moderate': 500, 'aggressive': 750 };
      tdee += surpluses[rate];
    }
    // If goal is 'maintain', tdee stays as is

    return Math.round(tdee);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    // Validate rate is selected for lose/gain goals
    if ((formData.goal === 'lose' || formData.goal === 'gain') && !formData.rate) {
      alert('Please select a rate for your goal!');
      return;
    }

    const calories = calculateCalories();
    setCalorieTarget(calories);

    setTimeout(() => {
      navigateTo('dashboard', { name: formData.name, calorieTarget: calories });
    }, 3000);
  };

  return (
    <div className="auth-page">
      <div className="auth-container signup-container">
        <button className="back-link" onClick={() => navigateTo('landing')}>← Back to Home</button>
        <h1>Sign Up</h1>
        
        {calorieTarget ? (
          <div className="success-message">
            <h2>Account created!</h2>
            <p>Your estimated daily calorie target is <strong>{calorieTarget} kcal</strong>.</p>
            <p className="redirect-text">Redirecting to dashboard...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Password</label>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input 
                  type="password" 
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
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
                  min="1"
                  required
                />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select 
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select...</option>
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
                  min="1"
                  required
                />
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input 
                  type="number" 
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Activity Level</label>
              <select 
                name="activityLevel"
                value={formData.activityLevel}
                onChange={handleChange}
                required
              >
                <option value="">Select...</option>
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="lightly">Lightly Active (1-3 days/week)</option>
                <option value="moderately">Moderately Active (3-5 days/week)</option>
                <option value="very">Very Active (6-7 days/week)</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Goal</label>
                <select 
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select...</option>
                  <option value="lose">Lose Weight</option>
                  <option value="maintain">Maintain Weight</option>
                  <option value="gain">Gain Weight</option>
                </select>
              </div>
              {formData.goal !== 'maintain' && formData.goal !== '' && (
                <div className="form-group">
                  <label>Rate</label>
                  <select 
                    name="rate"
                    value={formData.rate}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select...</option>
                    <option value="slow">Slow (0.25 kg/week)</option>
                    <option value="moderate">Moderate (0.5 kg/week)</option>
                    <option value="aggressive">Aggressive (0.75 kg/week)</option>
                  </select>
                </div>
              )}
            </div>

            <button type="submit" className="btn">Create Account</button>
          </form>
        )}
        
        <p className="auth-link">
          Already have an account? <button className="text-link" onClick={() => navigateTo('login')}>Login</button>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;