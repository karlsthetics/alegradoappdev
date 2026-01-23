import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';


const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className={styles.about}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
          About Me
        </motion.h2>

        <motion.div className={styles.content} variants={itemVariants}>
          <div className={styles.text}>
            <p>
              I have over two years of experience working in the BPO industry, where I handled roles in technical support,
              sales, and customer service. This background helped me develop strong communication skills, problem-
              solving abilities, and the capacity to adapt quickly in fast-paced environments. I’m comfortable working with
              diverse clients, resolving concerns efficiently, and maintaining a high standard of professionalism.
            </p>
            <p>
              Alongside my corporate experience, I spent three years as a freelance fitness coach, helping clients achieve
              their health and fitness goals through personalized programs and consistent guidance. This role
              strengthened my skills in coaching, accountability, and client relationship management, while also teaching
              me how to manage my time independently and run my own services effectively.
            </p>
            <p>
              Earlier in my academic journey, I demonstrated my creativity and technical interest by developing an
              application during senior high school, which earned a championship award. This achievement reflects my
              initiative, innovative thinking, and willingness to take on challenges—qualities I continue to apply in both my
              professional and freelance work today.
            </p>

            <div className={styles.techStack}>
              <div className={styles.techItem}>React.js</div>
              <div className={styles.techItem}>Node.js</div>
              <div className={styles.techItem}>TypeScript</div>
              <div className={styles.techItem}>MongoDB</div>
              <div className={styles.techItem}>Next.js</div>
              <div className={styles.techItem}>GraphQL</div>
              <div className={styles.techItem}>PostgreSQL</div>
              <div className={styles.techItem}>AWS</div>
            </div>
          </div>

          <motion.div className={styles.image} variants={itemVariants}>
            <img 
              src="/Downloads/alegrado.jpg" 
              alt="Profile" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: 'var(--radius-lg)'
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
