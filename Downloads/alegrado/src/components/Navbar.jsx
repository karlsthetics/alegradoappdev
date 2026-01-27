import React from 'react';
import '../styles/Navbar.css';

function Navbar({ isDark, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <h2>Portfolio</h2>
        </div>
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="theme-toggle" onClick={toggleTheme}>
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
