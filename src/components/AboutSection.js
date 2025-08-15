import React from 'react';
import { motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
} from 'react-icons/fa';
import { SiFirebase, SiTailwindcss, SiMongodb } from 'react-icons/si';

const skills = [
  { name: 'HTML', icon: <FaHtml5 size={28} />, color: '#e44d26' },
  { name: 'CSS', icon: <FaCss3Alt size={28} />, color: '#264de4' },
  { name: 'JavaScript', icon: <FaJs size={28} />, color: '#f7df1e' },
  { name: 'React', icon: <FaReact size={28} />, color: '#61dafb' },
  { name: 'Node.js', icon: <FaNodeJs size={28} />, color: '#3c873a' },
  { name: 'Firebase', icon: <SiFirebase size={28} />, color: '#ffcb2b' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss size={28} />, color: '#38bdf8' },
  { name: 'Git', icon: <FaGitAlt size={28} />, color: '#f1502f' },
  { name: 'Figma', icon: <FaFigma size={28} />, color: '#a259ff' },
  { name: 'MongoDB', icon: <SiMongodb size={28} />, color: '#47a248' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      <p className="about-text">
        I'm Mohammed, a passionate software developer based in Lagos.
        I specialize in building responsive web applications using tools like React, Node.js, and Firebase.
      </p>

      <h3 className="skills-title">Skills & Tools</h3>

      <motion.div
        className="skills-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-card"
            variants={itemVariants}
            whileHover={{ scale: 1.08, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div
              className="icon glow"
              style={{ color: skill.color, '--glow-color': skill.color }}
            >
              {skill.icon}
            </div>
            <div className="label">{skill.name}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default AboutSection;
