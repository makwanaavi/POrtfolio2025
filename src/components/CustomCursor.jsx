import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './CustomCursor.css';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const mouseEnter = () => setIsVisible(true);
    const mouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', mouseMove);
    document.addEventListener('mouseenter', mouseEnter);
    document.addEventListener('mouseleave', mouseLeave);

    // Add cursor variant detection
    const addEventListeners = () => {
      const links = document.querySelectorAll('a, button, .cursor-pointer');
      const projects = document.querySelectorAll('.project-card, .service-card, .achievement-card');

      links.forEach((el) => {
        el.addEventListener('mouseenter', () => setCursorVariant('link'));
        el.addEventListener('mouseleave', () => setCursorVariant('default'));
      });

      projects.forEach((el) => {
        el.addEventListener('mouseenter', () => setCursorVariant('project'));
        el.addEventListener('mouseleave', () => setCursorVariant('default'));
      });
    };

    // Delay to ensure DOM elements are rendered
    const timer = setTimeout(addEventListeners, 1000);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      document.removeEventListener('mouseenter', mouseEnter);
      document.removeEventListener('mouseleave', mouseLeave);
      clearTimeout(timer);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 10,
      y: mousePosition.y - 10,
      width: 20,
      height: 20,
      backgroundColor: 'rgba(99, 102, 241, 0.5)',
      mixBlendMode: 'difference',
    },
    link: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      width: 40,
      height: 40,
      backgroundColor: 'rgba(99, 102, 241, 0.8)',
      mixBlendMode: 'difference',
    },
    project: {
      x: mousePosition.x - 25,
      y: mousePosition.y - 25,
      width: 50,
      height: 50,
      backgroundColor: 'rgba(139, 92, 246, 0.6)',
      mixBlendMode: 'difference',
    },
  };

  // Only show custom cursor on desktop
  if (window.innerWidth < 768) {
    return null;
  }

  return (
    <motion.div
      className={`custom-cursor ${isVisible ? 'visible' : 'hidden'}`}
      variants={variants}
      animate={cursorVariant}
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 28,
      }}
    />
  );
};

export default CustomCursor;