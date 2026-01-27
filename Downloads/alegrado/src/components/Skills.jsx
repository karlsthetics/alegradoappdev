import React from 'react';
import '../styles/Skills.css';

function Skills({ isDark }) {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "HTML/CSS", "JavaScript", "Tailwind CSS", "Responsive Design"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "MongoDB", "REST APIs", "Authentication"]
    },
    {
      category: "Tools & Others",
      skills: ["Git", "Docker", "VS Code", "Figma", "Agile"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2>Skills & Expertise</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.category}</h3>
              <ul className="skills-list">
                {category.skills.map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
