import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import styles from './Projects.module.css';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: 'Sales',
      description: 'Drive results by connecting customers with tailored solutions that meet their unique needs and goals.',
      tech: ['Persuasion', 'Relationship', 'Value', 'Closing'],
    },
    {
      id: 2,
      title: 'Fitness Coaching',
      description: 'Empowering clients to reach their full potential through personalized fitness plans and consistent support.',
      tech: ['Motivation', 'Progress', 'Longevity'],
    },
    {
      id: 3,
      title: 'Tech Support',
      description: 'Providing efficient solutions to resolve technical issues and ensure seamless user experiences.',
      tech: ['Troubleshooting', 'Resolution', 'Support'],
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
    <section id="projects" className={styles.projects}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
          Featured Projects
        </motion.h2>

        <motion.div className={styles.grid} variants={containerVariants}>
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className={styles.projectCard}
              variants={itemVariants}
            >
              <div className={styles.projectImage}>
                <div>Project Image</div>
              </div>

              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDescription}>{project.description}</p>

              <div className={styles.tech}>
                {project.tech.map((t) => (
                  <span key={t} className={styles.techTag}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.links}>
                {project.github && (
                  <a href={project.github} className={styles.link} title="View on GitHub">
                    <Github size={16} style={{ display: 'inline', marginRight: '4px' }} />
                    Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} className={styles.link} title="View Live">
                    <ExternalLink size={16} style={{ display: 'inline', marginRight: '4px' }} />
                    Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
