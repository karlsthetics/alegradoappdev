import React from 'react';
import '../styles/About.css';

function About({ isDark }) {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2>About Me</h2>
        <p className="about-intro">
          Hi! I'm a passionate developer with a love for creating beautiful, 
          functional web experiences. With expertise in modern technologies and 
          a user-centered approach, I transform ideas into reality.
        </p>
        <div className="about-grid">
          <div className="about-card">
            <h3>🎯 Mission</h3>
            <p>Building elegant solutions to complex problems through clean, efficient code.</p>
          </div>
          <div className="about-card">
            <h3>💡 Approach</h3>
            <p>User-focused design combined with robust technical implementation.</p>
          </div>
          <div className="about-card">
            <h3>🚀 Goal</h3>
            <p>Creating impactful digital products that make a difference.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
