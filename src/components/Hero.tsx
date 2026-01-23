import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="home" className={styles.hero}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className={styles.subtitle} variants={itemVariants}>
          Welcome to my portfolio
        </motion.p>
        
        <motion.h1 className={styles.title} variants={itemVariants}>
          Tech Support, Customer Service Representative, & Fitness Coach
        </motion.h1>
        
        <motion.p className={styles.description} variants={itemVariants}>
          As a Tech Support professional, I specialize in resolving technical issues efficiently,
           ensuring seamless user experiences with every interaction. 
           With my background in Customer Service,
           I am adept at understanding client needs and providing tailored solutions,
            while my experience as a Fitness Coach empowers individuals to achieve their health and fitness goals
             through personalized plans and consistent motivation.
        </motion.p>

        <motion.div className={styles.cta} variants={itemVariants}>
          <button className={styles.ctaPrimary}>View My Projects</button>
          <button className={styles.ctaSecondary}>Get in Touch</button>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.scroll}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={24} color="var(--color-primary)" />
      </motion.div>
    </section>
  );
};

export default Hero;
