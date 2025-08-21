import React from 'react';
import { motion } from 'framer-motion';
import {
  FaJsSquare, FaReact, FaHtml5, FaCss3Alt, FaSass, FaBootstrap,
  FaGitAlt, FaFigma
} from 'react-icons/fa';
import { SiTypescript, SiRedux, SiChartdotjs, SiStyledcomponents, SiNextdotjs } from 'react-icons/si';
import "../styles/skills.css";

const skills = [
  { name: 'JavaScript', icon: <FaJsSquare size={28} color="#facc15" /> },
  { name: 'TypeScript', icon: <SiTypescript size={28} color="#3b82f6" /> },
  { name: 'React', icon: <FaReact size={28} color="#38bdf8" /> },
  { name: 'Redux', icon: <SiRedux size={28} color="#a78bfa" /> },
  { name: 'Next.js', icon: <SiNextdotjs size={28} color="#fff" /> },
  { name: 'HTML5', icon: <FaHtml5 size={28} color="#f97316" /> },
  { name: 'CSS3', icon: <FaCss3Alt size={28} color="#0ea5e9" /> },
  { name: 'Sass', icon: <FaSass size={28} color="#ec4899" /> },
  { name: 'Styled Components', icon: <SiStyledcomponents size={28} color="#f472b6" /> },
  { name: 'Bootstrap', icon: <FaBootstrap size={28} color="#c084fc" /> },
  { name: 'Chart.js', icon: <SiChartdotjs size={28} color="#f87171" /> },
  { name: 'Git', icon: <FaGitAlt size={28} color="#f97316" /> },
  { name: 'Figma', icon: <FaFigma size={28} color="#38bdf8" /> },
];

const Skills = () => (
  <section id="skills" className="container">
    <h2>🧰 Skills</h2>
    <div className="skills-grid">
      {skills.map((skill, index) => (
        <motion.div
          key={index}
          className="skill-card"
          whileHover={{ scale: 1.1, rotate: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div>{skill.icon}</div>
          <span>{skill.name}</span>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Skills;
