import React from 'react';
import { FaLinkedin, FaEnvelope, FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      id="contact"
      className="footer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>📬 Contact Me</h2>
      <div className="footer-links">
        <a href="mailto:smylietagra300@gmail.com" target="_blank" rel="noopener noreferrer">
          <FaEnvelope size={20} /> smyliearora@gmail.com
        </a>
        <a href="www.linkedin.com/in/smylie-a799a220a" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={20} /> LinkedIn
        </a>
        <a href="https://github.com/your-github-handle" target="_blank" rel="noopener noreferrer">
          <FaGithub size={20} /> GitHub
        </a>
      </div>
      <p className="copyright">
        &copy; {new Date().getFullYear()} Smylie. Built with 💙 using React & Framer Motion.
      </p>
    </motion.footer>
  );
};

export default Footer;

