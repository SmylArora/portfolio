import React from 'react';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Hero from './components/Hero';
import { motion } from 'framer-motion';
import "./styles/global.css"

function App() {
  return (
 <div>
       <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Footer />
    </motion.div>
      </div>
  );
}

export default App;
