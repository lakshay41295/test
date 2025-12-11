import React from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce application built with React and Flask. Features include user authentication, product management, shopping cart, and payment integration.',
      technologies: ['React', 'Flask', 'PostgreSQL', 'Stripe'],
      github: 'https://github.com',
      demo: 'https://example.com',
      image: '🛒',
    },
    {
      title: 'Task Management App',
      description:
        'A collaborative task management application built with Vue.js. Real-time updates, drag-and-drop functionality, and team collaboration features.',
      technologies: ['Vue.js', 'Node.js', 'Socket.io', 'MongoDB'],
      github: 'https://github.com',
      demo: 'https://example.com',
      image: '📋',
    },
    {
      title: 'Social Media Dashboard',
      description:
        'A responsive dashboard for managing social media accounts. Built with React and Flask, featuring analytics, scheduling, and content management.',
      technologies: ['React', 'Flask', 'Chart.js', 'REST API'],
      github: 'https://github.com',
      demo: 'https://example.com',
      image: '📊',
    },
    {
      title: 'Portfolio Website',
      description:
        'A modern, responsive portfolio website showcasing projects and skills. Built with React and deployed on Vercel.',
      technologies: ['React', 'Vite', 'CSS3', 'Vercel'],
      github: 'https://github.com',
      demo: 'https://example.com',
      image: '💼',
    },
  ]

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <h2 className="section-title">Featured Projects</h2>
        <div className="section-divider"></div>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">{project.image}</div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <FaGithub /> Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects

