import React from 'react';
import { motion } from 'framer-motion';
import bg from '../assets/BG.jpg';
import '../styles/hero.css';

const Hero = () => (
  <section className="hero" style={{ backgroundImage: `url(${bg})` }}>
    <div className="hero-content">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Smylie — Frontend Developer
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Creating immersive UIs using React, PWA and modern web tools 🚀
      </motion.p>
      <motion.a
        href="#projects"
        className="btn"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
        style={{
          marginTop: '20px',
          display: 'inline-block',
          backgroundColor: '#38bdf8',
          padding: '10px 24px',
          borderRadius: '8px',
          color: '#0f172a',
          fontWeight: 'bold',
        }}
      >
        View Projects
      </motion.a>
    </div>
  </section>
);

export default Hero;
