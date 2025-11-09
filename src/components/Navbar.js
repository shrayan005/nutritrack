import React from 'react';

function Navbar({ currentPage, navigateTo, onLogout }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'meals', label: 'Meals', icon: '🍽️' },
    { id: 'progress', label: 'Progress', icon: '📈' },
    { id: 'coach', label: 'Coach', icon: '🤖' },
    { id: 'habits', label: 'Habits', icon: '✓' },
    { id: 'profile', label: 'Profile', icon: '👤' }
  ];

  return (
    <nav className="app-navbar">
      <div className="navbar-content">
        <div className="navbar-logo" onClick={() => navigateTo('dashboard')}>
          NUTRITRACK
        </div>
        <div className="navbar-links">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`navbar-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => navigateTo(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>
        <button className="navbar-logout" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;