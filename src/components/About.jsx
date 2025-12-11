import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <div className="section-divider"></div>
      </div>
      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a passionate web developer with expertise in building modern,
            scalable web applications. I specialize in frontend development using
            Vue.js and React, creating intuitive and responsive user interfaces
            that provide exceptional user experiences.
          </p>
          <p>
            On the backend, I work with Flask to build robust RESTful APIs and
            server-side applications. I'm experienced in designing database
            schemas, implementing authentication systems, and optimizing
            application performance.
          </p>
          <p>
            I'm always eager to learn new technologies and best practices,
            staying up-to-date with the latest trends in web development. When
            I'm not coding, I enjoy contributing to open-source projects and
            sharing knowledge with the developer community.
          </p>
        </div>
        <div className="about-stats">
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">3+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

