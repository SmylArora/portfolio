import React from 'react';
import { motion } from 'framer-motion';

const About = () => (
  <motion.section
    id="about"
    className="container"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <h2>About Me</h2>
    <p>Hello! I'm a Frontend Developer with experience in building responsive and performant web applications using React, JavaScript (ES6+), HTML5, CSS3, and more. Passionate about crafting delightful user experiences and clean, maintainable code.
    </p>
  </motion.section>
);

export default About;

