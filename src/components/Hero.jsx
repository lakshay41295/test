import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hi, I'm a <span className="highlight">Web Developer</span>
          </h1>
          <p className="hero-subtitle">
            I build modern, responsive web applications using Vue, React, and
            Flask. Passionate about creating seamless user experiences and
            scalable backend solutions.
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </button>
          </div>
          <div className="hero-social">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:your.email@example.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-illustration">
            <div className="code-block">
              <div className="code-line">
                <span className="code-keyword">const</span>{' '}
                <span className="code-variable">developer</span> ={' '}
                <span className="code-brace">{'{'}</span>
              </div>
              <div className="code-line indent">
                <span className="code-property">name</span>:{' '}
                <span className="code-string">'Web Developer'</span>,
              </div>
              <div className="code-line indent">
                <span className="code-property">skills</span>:{' '}
                <span className="code-bracket">[</span>
                <span className="code-string">'React'</span>,{' '}
                <span className="code-string">'Vue'</span>,{' '}
                <span className="code-string">'Flask'</span>
                <span className="code-bracket">]</span>
              </div>
              <div className="code-line">
                <span className="code-brace">{'}'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

