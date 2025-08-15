import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'SmartChat AI',
    description: 'An AI chatbot app built with Flutter, integrated with OpenAI GPT and Firebase.',
    tech: ['Flutter', 'OpenAI', 'Firebase'],
    link: '#',
    details: 'This app allows users to chat with AI, store messages in Firebase, and provides a beautiful, responsive UI built in Flutter.',
  },
  {
    title: 'Lost & Found System',
    description: 'Full-stack app for reporting and managing lost items using React, Node, and MongoDB.',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: '#',
    details: 'Users can post lost/found items, search, and chat in real-time. Secure authentication and image uploads included.',
  },
  {
    title: 'Travel Smart Website',
    description: 'A responsive travel website for planning trips with clean UI and smooth navigation.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: '#',
    details: 'Includes destination search, booking forms, and interactive maps. Designed to be fully mobile-friendly.',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>
      <p className="section-subtext">A glimpse into some of the work I've built</p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="flip-card"
            initial={{ rotateY: 0 }}
            whileHover={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
          >
            {/* Front of card */}
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-list">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Back of card */}
              <div className="flip-card-back">
                <p>{project.details}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="view-link">
                  View Project ↗
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
