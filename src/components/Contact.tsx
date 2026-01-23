import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import styles from './Contact.module.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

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
    <section id="contact" className={styles.contact}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
          Get In Touch
        </motion.h2>

        <motion.p className={styles.description} variants={itemVariants}>
          Have a project in mind or want to collaborate? I'd love to hear from you!
        </motion.p>

        <motion.form
          className={styles.form}
          onSubmit={handleSubmit}
          variants={containerVariants}
        >
          <motion.div className={styles.formGroup} variants={itemVariants}>
            <label className={styles.label} htmlFor="name">
              Name
            </label>
            <input
              className={styles.input}
              type="text"
              id="name"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </motion.div>

          <motion.div className={styles.formGroup} variants={itemVariants}>
            <label className={styles.label} htmlFor="email">
              Email
            </label>
            <input
              className={styles.input}
              type="email"
              id="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </motion.div>

          <motion.div className={styles.formGroup} variants={itemVariants}>
            <label className={styles.label} htmlFor="message">
              Message
            </label>
            <textarea
              className={styles.textarea}
              id="message"
              name="message"
              placeholder="Your message..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </motion.div>

          <motion.button
            className={styles.submit}
            type="submit"
            variants={itemVariants}
          >
            {submitted ? '✓ Message Sent!' : 'Send Message'}
          </motion.button>
        </motion.form>

        <div className={styles.socialLinks}>
          <a
            href="https://github.com"
            className={styles.socialLink}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            className={styles.socialLink}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://twitter.com"
            className={styles.socialLink}
            target="_blank"
            rel="noopener noreferrer"
            title="Twitter"
          >
            <Twitter size={20} />
          </a>
          <a
            href="mailto:your@email.com"
            className={styles.socialLink}
            title="Email"
          >
            <Mail size={20} />
          </a>
        </div>

        <div className={styles.email}>
          <p>
            Or email me directly at{' '}
            <a href="mailto:your@email.com" className={styles.emailLink}>
              your@email.com
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
