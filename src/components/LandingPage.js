import React from 'react';

function LandingPage({ navigateTo }) {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-page">
      <header className="header">
        <div className="logo">NUTRITRACK</div>
        <nav className="nav">
          <button className="nav-link" onClick={() => scrollToSection('features')}>Features</button>
          <button className="nav-link" onClick={() => scrollToSection('about')}>About</button>
          <button className="nav-link" onClick={() => navigateTo('login')}>Login</button>
          <button className="nav-link" onClick={() => navigateTo('signup')}>Sign Up</button>
        </nav>
      </header>
      
      <main className="hero">
        <h1 className="hero-title">YOUR AI NUTRITION COACH.</h1>
        <p className="hero-subtitle">Track your meals. Reach your goals. Powered by AI.</p>
        <div className="hero-buttons">
          <button className="btn" onClick={() => navigateTo('login')}>Login</button>
          <button className="btn" onClick={() => navigateTo('signup')}>Sign Up</button>
        </div>
      </main>

      <section id="features" className="features-section">
        <h2 className="section-title">Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Smart Calorie Tracking</h3>
            <p>Get personalized daily calorie targets based on your unique profile, goals, and activity level using scientifically-backed formulas.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Goal-Based Planning</h3>
            <p>Whether you want to lose, maintain, or gain weight, NutriTrack adapts your nutrition plan to match your specific objectives.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Progress Monitoring</h3>
            <p>Track your weight trends over time and receive AI-powered coaching insights to keep you on track toward your goals.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered Insights</h3>
            <p>Receive weekly personalized recommendations and adjustments based on your progress and changing needs.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Quick & Simple</h3>
            <p>Log your meals in seconds with an intuitive interface designed for everyday use without the complexity.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Private & Secure</h3>
            <p>Your data belongs to you. We prioritize your privacy and keep your health information completely secure.</p>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-content">
          <h2 className="section-title">About NutriTrack</h2>
          <div className="about-text">
            <p>
              NutriTrack was built with one goal in mind: to make nutrition tracking simple, effective, and sustainable. 
              We believe that reaching your health goals shouldn't require a nutrition degree or hours of meal planning.
            </p>
            <p>
              Using the scientifically-validated Mifflin-St Jeor equation and intelligent algorithms, NutriTrack 
              calculates your personalized calorie targets and adapts them as you progress. Our AI-powered coaching 
              analyzes your weekly trends to provide actionable insights that help you stay on track.
            </p>
            <p>
              Unlike other apps that overwhelm you with complexity, NutriTrack focuses on what matters most: 
              consistent tracking, smart recommendations, and sustainable results. Whether you're looking to lose 
              weight, build muscle, or maintain a healthy lifestyle, we're here to support your journey every step 
              of the way.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-number">2000+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat">
              <div className="stat-number">95%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Meals Tracked</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2024 NutriTrack. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default LandingPage;