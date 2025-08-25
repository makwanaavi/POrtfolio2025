import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>{'<Dev/>'}</h3>
            <p>
              Crafting digital experiences with passion and precision. 
              Let's build something amazing together.
            </p>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Services</h4>
              <ul>
                <li><a href="#projects">Web Development</a></li>
                <li><a href="#projects">React Applications</a></li>
                <li><a href="#projects">UI/UX Design</a></li>
                <li><a href="#projects">Performance Optimization</a></li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Connect</h4>
              <ul>
                <li><a href="mailto:hello@johndoe.dev">Email</a></li>
                <li><a href="https://linkedin.com/in/johndoe" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href="https://github.com/johndoe" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href="https://twitter.com/johndoe" target="_blank" rel="noopener noreferrer">Twitter</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>
              © {currentYear} Makwana Avi. Made with <Heart size={16} className="heart" /> in San Francisco.
            </p>
          </div>

          <motion.button
            className="scroll-to-top"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;