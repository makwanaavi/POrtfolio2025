import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote, ChevronLeft, ChevronRight, Star, Award, Users, Trophy } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Product Manager at TechCorp',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'Working with John was an absolute pleasure. His attention to detail and ability to bring our vision to life exceeded our expectations. The project was delivered on time and the quality was outstanding.',
      rating: 5,
      company: 'TechCorp',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CEO at StartupXYZ',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'John delivered exceptional work on our e-commerce platform. His technical expertise and problem-solving skills helped us overcome complex challenges. I would highly recommend him for any frontend development project.',
      rating: 5,
      company: 'StartupXYZ',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Design Director at CreativeAgency',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'The collaboration with John was seamless. He perfectly translated our designs into responsive, interactive web experiences. His understanding of UX principles and modern development practices is impressive.',
      rating: 5,
      company: 'CreativeAgency',
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'CTO at DataDriven',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'Johns code quality and architectural decisions were excellent. He built a scalable solution that has served our growing user base well. Professional, reliable, and highly skilled.',
      rating: 5,
      company: 'DataDriven',
    },
  ];

  const achievements = [
    {
      icon: <Trophy size={32} />,
      number: '50+',
      label: 'Projects Completed',
      description: 'Successfully delivered projects across various industries',
    },
    {
      icon: <Users size={32} />,
      number: '30+',
      label: 'Happy Clients',
      description: 'Built lasting relationships with satisfied customers',
    },
    {
      icon: <Award size={32} />,
      number: '3+',
      label: 'Years Experience',
      description: 'Continuous learning and professional growth',
    },
    {
      icon: <Star size={32} />,
      number: '5.0',
      label: 'Average Rating',
      description: 'Consistently high-quality work and service',
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="testimonials" className="section testimonials" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Client Testimonials
          </motion.h2>

          <div className="testimonials-content">
            <motion.div className="testimonial-slider" variants={itemVariants}>
              <div className="slider-container">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial}
                    className="testimonial-card"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="quote-icon">
                      <Quote size={40} />
                    </div>

                    <div className="testimonial-content">
                      <p>"{testimonials[currentTestimonial].content}"</p>
                      
                      <div className="rating">
                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                          <Star key={i} size={20} fill="currentColor" />
                        ))}
                      </div>
                    </div>

                    <div className="testimonial-author">
                      <div className="author-image">
                        <img
                          src={testimonials[currentTestimonial].image}
                          alt={testimonials[currentTestimonial].name}
                          loading="lazy"
                        />
                      </div>
                      <div className="author-info">
                        <h4>{testimonials[currentTestimonial].name}</h4>
                        <p>{testimonials[currentTestimonial].role}</p>
                        <span>{testimonials[currentTestimonial].company}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="slider-controls">
                  <motion.button
                    className="slider-btn prev"
                    onClick={prevTestimonial}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft size={24} />
                  </motion.button>

                  <div className="slider-dots">
                    {testimonials.map((_, index) => (
                      <motion.button
                        key={index}
                        className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                        onClick={() => setCurrentTestimonial(index)}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.8 }}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>

                  <motion.button
                    className="slider-btn next"
                    onClick={nextTestimonial}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Next testimonial"
                  >
                    <ChevronRight size={24} />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            <motion.div className="achievements" variants={itemVariants}>
              <h3>Achievements & Stats</h3>
              <div className="achievements-grid">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.label}
                    className="achievement-card"
                    variants={itemVariants}
                    whileHover={{
                      y: -5,
                      transition: { type: 'spring', stiffness: 300 }
                    }}
                  >
                    <div className="achievement-icon">{achievement.icon}</div>
                    <div className="achievement-number">{achievement.number}</div>
                    <div className="achievement-label">{achievement.label}</div>
                    <div className="achievement-description">{achievement.description}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;