import React from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import '../styles/LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/register');
  };

  const handleLearnMore = () => {
    navigate('/login');
  };

  return (
    <>
      <NavBar />
      <div className="landing-page">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Master Guitar Chords with <span className="highlight">StrumUp</span>
            </h1>
            <p className="hero-subtitle">
              Learn guitar chords through interactive games, perfect your tuning, 
              and develop your musical skills with our comprehensive learning platform.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={handleGetStarted}>
                Get Started Free
              </button>
              <button className="btn-secondary" onClick={handleLearnMore}>
                Learn More
              </button>
            </div>
          </div>
          <div className="hero-image">
            <img src='src/assets/StrumUpLogo.svg'/>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <h2 className="section-title">Why Choose StrumUp?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🎸</div>
                <h3>Interactive Learning</h3>
                <p>Master chord recognition through engaging visual and audio games that adapt to your skill level.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📈</div>
                <h3>Progress Tracking</h3>
                <p>Track your improvement with detailed statistics and personalized learning paths.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3>Multiple Chord Types</h3>
                <p>Learn open chords, minor chords, power chords, 7th chords, and more advanced variations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Learning Modes Section */}
        <section className="learning-modes-section">
          <div className="container">
            <h2 className="section-title">Two Ways to Learn</h2>
            <div className="modes-container">
              <div className="mode-card">
                <div className="mode-icon">👁️</div>
                <h3>Visual Learning</h3>
                <p>Recognize chords by sight. Perfect for visual learners who want to quickly identify chord shapes and finger positions.</p>
                <ul className="mode-features">
                  <li>Chord shape recognition</li>
                  <li>Finger positioning guides</li>
                  <li>Visual chord diagrams</li>
                </ul>
              </div>
              <div className="mode-card">
                <div className="mode-icon">👂</div>
                <h3>Audio Learning</h3>
                <p>Train your ear to recognize chords by sound. Essential for developing musical intuition and playing by ear.</p>
                <ul className="mode-features">
                  <li>Chord sound recognition</li>
                  <li>Ear training exercises</li>
                  <li>Audio chord samples</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Chord Types Section */}
        <section className="chord-types-section">
          <div className="container">
            <h2 className="section-title">Master All Chord Types</h2>
            <div className="chord-types-grid">
              <div className="chord-type">
                <h4>Open Chords</h4>
                <p>A, C, G, E, D</p>
              </div>
              <div className="chord-type">
                <h4>Minor Chords</h4>
                <p>Em, Dm, Am</p>
              </div>
              <div className="chord-type">
                <h4>Power Chords</h4>
                <p>E5, G5, A5, C5, D5</p>
              </div>
              <div className="chord-type">
                <h4>7th Chords</h4>
                <p>A7, D7, E7, G7</p>
              </div>
              <div className="chord-type">
                <h4>Major 7th</h4>
                <p>Cmaj7, Dmaj7, Emaj7, Gmaj7</p>
              </div>
              <div className="chord-type">
                <h4>Add9 Chords</h4>
                <p>Cadd9, Dadd9, Eadd9, Gadd9</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <h2 className="cta-title">Ready to Start Your Guitar Journey?</h2>
            <p className="cta-subtitle">
              Join thousands of guitarists who have improved their skills with StrumUp
            </p>
            <button className="btn-primary btn-large" onClick={handleGetStarted}>
              Start Learning Today
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

export default LandingPage;
