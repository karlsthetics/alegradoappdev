import React from 'react';
import { motion } from 'framer-motion';
import styles from './Experience.module.css';

interface ExperienceItem {
  id: number;
  position: string;
  company: string;
  date: string;
  description: string;
  achievements: string[];
}

const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 1,
      position: 'Senior Full-Stack Developer',
      company: 'Tech Innovations Inc.',
      date: '2021 - Present',
      description: 'Leading the development of scalable web applications and mentoring junior developers.',
      achievements: [
        'Architected microservices-based platform handling 100k+ daily users',
        'Improved application performance by 45% through optimization',
        'Established coding standards and best practices for the team',
      ],
    },
    {
      id: 2,
      position: 'Full-Stack Developer',
      company: 'Digital Solutions Co.',
      date: '2019 - 2021',
      description: 'Built and maintained multiple web applications using modern tech stack.',
      achievements: [
        'Developed 15+ projects for clients across various industries',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Collaborated with designers and product teams for better UX',
      ],
    },
    {
      id: 3,
      position: 'Junior Web Developer',
      company: 'StartUp Hub',
      date: '2018 - 2019',
      description: 'Started career building frontend components and learning backend development.',
      achievements: [
        'Built responsive interfaces using React and modern CSS',
        'Contributed to 5+ successful product launches',
        'Participated in agile development and sprint planning',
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className={styles.experience}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
          Experience & Education
        </motion.h2>

        <motion.div className={styles.timeline} variants={containerVariants}>
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              className={styles.timelineItem}
              variants={itemVariants}
            >
              <div className={styles.dot} />
              <div className={styles.header}>
                <div>
                  <p className={styles.position}>{exp.position}</p>
                  <p className={styles.company}>{exp.company}</p>
                </div>
                <span className={styles.date}>{exp.date}</span>
              </div>

              <p className={styles.description}>{exp.description}</p>

              <div className={styles.achievements}>
                {exp.achievements.map((achievement, idx) => (
                  <p key={idx} className={styles.achievement}>
                    {achievement}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;
