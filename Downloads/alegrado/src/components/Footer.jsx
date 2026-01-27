import React from 'react';
import '../styles/Footer.css';

function Footer({ isDark }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {currentYear} My Portfolio. All rights reserved.</p>
        <p>Designed and built with ❤️</p>
      </div>
    </footer>
  );
}

export default Footer;
