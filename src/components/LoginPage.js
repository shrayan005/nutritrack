import React, { useState } from 'react';

function LoginPage({ navigateTo }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      navigateTo('dashboard', { name: 'User', calorieTarget: 2000 });
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <button className="back-link" onClick={() => navigateTo('landing')}>← Back to Home</button>
        <h1>Login</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="btn">Login</button>
        </form>
        <p className="auth-link">
          Don't have an account? <button className="text-link" onClick={() => navigateTo('signup')}>Sign up</button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;