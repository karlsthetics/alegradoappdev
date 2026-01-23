import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>Karl Alegrado</div>
      
      <nav className={`${styles.nav} ${isMenuOpen ? styles.active : ''}`}>
        <li className={styles.navLink} onClick={() => scrollToSection('home')}>
          Home
        </li>
        <li className={styles.navLink} onClick={() => scrollToSection('about')}>
          About
        </li>
        <li className={styles.navLink} onClick={() => scrollToSection('projects')}>
          Projects
        </li>
        <li className={styles.navLink} onClick={() => scrollToSection('skills')}>
          Skills
        </li>
        <li className={styles.navLink} onClick={() => scrollToSection('experience')}>
          Experience
        </li>
        <li className={styles.navLink} onClick={() => scrollToSection('contact')}>
          Contact
        </li>
      </nav>

      <div className={styles.controls}>
        <button
          className={styles.themeToggle}
          onClick={toggleTheme}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button
          className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
