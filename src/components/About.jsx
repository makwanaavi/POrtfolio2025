import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Palette, Zap, Users } from 'lucide-react';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const skills = [
    { name: 'JavaScript', level: 95 },
    { name: 'React.js', level: 90 },
    { name: 'HTML/CSS', level: 95 },
    { name: 'Node.js', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'Next.js', level: 85 },
  ];

  const services = [
    {
      icon: <Code size={32} />,
      title: 'Frontend Development',
      description: 'Building responsive and interactive web applications using modern frameworks and libraries.',
    },
    {
      icon: <Palette size={32} />,
      title: 'UI/UX Design',
      description: 'Creating beautiful and intuitive user interfaces with a focus on user experience.',
    },
    {
      icon: <Zap size={32} />,
      title: 'Performance Optimization',
      description: 'Optimizing websites for speed, SEO, and overall performance across all devices.',
    },
    {
      icon: <Users size={32} />,
      title: 'Collaboration',
      description: 'Working closely with teams and clients to deliver projects that exceed expectations.',
    },
  ];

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
    <section id="about" className="section about" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            About Me
          </motion.h2>

          <div className="about-content">
            <motion.div className="about-text" variants={itemVariants}>
              <div className="about-intro">
                <h3>Passionate Frontend Developer</h3>
                <p>
                  With over 3 years of experience in web development, I specialize in creating 
                  exceptional digital experiences that combine functionality with aesthetic appeal. 
                  I'm passionate about writing clean, efficient code and staying up-to-date with 
                  the latest technologies and industry best practices.
                </p>
                <p>
                  My journey in web development started with curiosity about how websites work, 
                  and it has evolved into a career focused on building scalable, user-friendly 
                  applications. I believe in the power of good design and its ability to solve 
                  real-world problems.
                </p>
              </div>

              <div className="about-values">
                <h4>What drives me:</h4>
                <ul>
                  <li>Creating seamless user experiences</li>
                  <li>Writing maintainable and scalable code</li>
                  <li>Continuous learning and growth</li>
                  <li>Collaborating with amazing teams</li>
                  <li>Solving complex technical challenges</li>
                </ul>
              </div>
            </motion.div>

            <motion.div className="about-skills" variants={itemVariants}>
              <h3>Technical Skills</h3>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, width: 0 }}
                    animate={inView ? { opacity: 1, width: '100%' } : { opacity: 0, width: 0 }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                  >
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ delay: index * 0.1 + 0.7, duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div className="services" variants={itemVariants}>
            <h3>What I Do</h3>
            <div className="services-grid">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  className="service-card"
                  variants={itemVariants}
                  whileHover={{
                    y: -10,
                    transition: { type: 'spring', stiffness: 300 }
                  }}
                >
                  <div className="service-icon">{service.icon}</div>
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;