import React from 'react';
import { motion } from 'framer-motion';
import styles from './Skills.module.css';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'Javascript', level: 95 },
        { name: 'HTML & CSS', level: 98 },
        { name: 'UI/UX Design', level: 80 },
      ],
    },
    {
      title: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Java', level: 88 },
        { name: 'Python', level: 80 },
        { name: 'C', level: 92 },
       
      ],
    },
    {
      title: 'Databases',
      icon: '🗄️',
      skills: [
        { name: 'SAP (ERP)', level: 88 },
        { name: 'SQL', level: 90 },

      ],
    },
    {
      title: 'Other Works',
      icon: '🛠️',
      skills: [
        { name: 'Communication', level: 95 },
        { name: 'Salestalking', level: 100 },
        { name: 'Coaching', level: 100 },
        { name: 'Customer Service', level: 80 },

      ],
    },
  ];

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" className={styles.skills}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
          Skills & Expertise
        </motion.h2>

        <motion.div className={styles.grid} variants={containerVariants}>
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              className={styles.skillCategory}
              variants={itemVariants}
            >
              <h3 className={styles.categoryTitle}>
                <span className={styles.categoryIcon}>{category.icon}</span>
                {category.title}
              </h3>

              <div className={styles.skillList}>
                {category.skills.map((skill) => (
                  <div key={skill.name} className={styles.skillItem}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <div className={styles.skillLevel}>
                      <motion.div
                        className={styles.skillBar}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
