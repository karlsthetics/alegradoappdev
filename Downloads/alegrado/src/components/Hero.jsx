import React from 'react';
import '../styles/Hero.css';

function Hero({ isDark }) {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="profile-image">
          <img src="https://via.placeholder.com/200?text=Your+Photo" alt="Profile" />
        </div>
        <h1>Welcome to My Portfolio</h1>
        <p className="tagline">Full Stack Developer | Web Designer | Problem Solver</p>
        <a href="#contact" className="cta-button">Get In Touch</a>
      </div>
    </section>
  );
}

export default Hero;
