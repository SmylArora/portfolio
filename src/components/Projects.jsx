// import React from 'react';
// import { motion } from 'framer-motion';

// const projects = [
//   { title: 'ME Stores', tech: 'React, Redux, SCSS', desc: 'High-performance PWA for Saudi e-commerce' },
//   { title: 'ALJF Finance Platform', tech: 'React, Material UI', desc: 'Digital loan service interface' },
//   { title: 'Mentorpedia', tech: 'Chart.js, Redux', desc: 'Analytics & mentor matching system' },
//   { title: 'RecommendGPT', tech: 'React + REST', desc: 'AI-based recommendation chat system' }
// ];

// const Projects = () => (
//   <section id="projects" className="container">
//     <h2>Projects</h2>
//     <div className="project-grid">
//       {projects.map((proj, i) => (
//         <motion.div
//           key={i}
//           className="card"
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           transition={{ type: 'spring', stiffness: 300 }}
//         >
//           <h3>{proj.title}</h3>
//           <p><strong>Tech:</strong> {proj.tech}</p>
//           <p>{proj.desc}</p>
//         </motion.div>
//       ))}
//     </div>
//   </section>
// );

// export default Projects;
import React from 'react';
import { motion } from 'framer-motion';
import {FaShoppingCart, FaRobot, FaChartLine, FaCar } from 'react-icons/fa';

const projects = [
  {
    title: 'ME Stores',
    tech: ['React', 'Redux', 'SCSS'],
    desc: 'High-performance PWA for Saudi e-commerce',
    icon: <FaShoppingCart size={30} color="#38bdf8" />,
  },
  {
    title: 'ALJF Finance Platform',
    tech: ['React', 'Material UI'],
    desc: 'Digital loan service interface',
    icon: <FaCar size={30} color="#38bdf8" />,
  },
  {
    title: 'Mentorpedia',
    tech: ['Chart.js', 'Redux'],
    desc: 'Analytics & mentor matching system',
    icon: <FaChartLine size={30} color="#38bdf8" />,
  },
  {
    title: 'RecommendGPT',
    tech: ['React', 'REST'],
    desc: 'AI-based recommendation chat system',
    icon: <FaRobot size={30} color="#38bdf8" />,
  },
];

const Projects = () => (
  <section id="projects" className="container">
    <h2>🚀 Projects</h2>
    <div className="project-grid">
      {projects.map((proj, i) => (
        <motion.div
          key={i}
          className="card"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 250 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {proj.icon}
            <h3>{proj.title}</h3>
          </div>
          <div style={{ marginTop: '8px' }}>
            <strong>Tech:</strong>{' '}
            {proj.tech.map((tool, index) => (
              <span
                key={index}
                style={{
                  background: '#38bdf8',
                  color: '#0f172a',
                  padding: '2px 8px',
                  margin: '0 6px 6px 0',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  display: 'inline-block',
                }}
              >
                {tool}
              </span>
            ))}
          </div>
          <p style={{ marginTop: '10px', color: '#cbd5e1' }}>{proj.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Projects;
