import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react"; // Icons

const phrases = [
  "Transforming Concepts into Seamless User Experiences",
  "Designing Fast and Fluid Interfaces",
  "Building Smart Web Solutions with React.js",
];

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[index];
    let timeout;

    if (charIndex < currentPhrase.length) {
      timeout = setTimeout(() => {
        setText((prev) => prev + currentPhrase[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 70);
    } else {
      timeout = setTimeout(() => {
        setCharIndex(0);
        setText("");
        setIndex((prev) => (prev + 1) % phrases.length);
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, index]);

  const navLinks = [
    { to: "about", label: "About" },
    { to: "projects", label: "Projects" },
    { to: "testimonials", label: "Testimonials" },
    { to: "contact", label: "Contact" },
  ];

  return (
    <motion.div
      className="hero-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Fixed Navbar */}
      <nav className="fixed-nav">
        {/* Desktop Menu */}
        <div className="desktop-menu">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              activeClass="active"
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ y: -200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -200, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                activeClass="active"
                to={link.to}
                smooth={true}
                duration={500}
                spy={true}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="subtitle">DYNAMIC WEB MAGIC WITH REACT.JS</p>

      <div className="spotlight">
        <motion.h1
          key={index}
          className="typewriter-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {text}
          <span className="cursor">|</span>
        </motion.h1>
      </div>

      <p className="description">
        Hi! I'm Mohammed, a Software Developer based in Lagos.
      </p>

      <Link to="projects" smooth={true} duration={500}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="cta-button"
        >
          Show my work <span className="ml-2">↗</span>
        </motion.button>
      </Link>
    </motion.div>
  );
};

export default HeroSection;
