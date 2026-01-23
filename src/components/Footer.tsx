import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p className={styles.copyright}>
          © {currentYear} Alex Portfolio. All rights reserved.
        </p>
        <ul className={styles.links}>
          <li>
            <a href="#home" className={styles.link}>
              Home
            </a>
          </li>
          <li>
            <a href="#projects" className={styles.link}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className={styles.link}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
