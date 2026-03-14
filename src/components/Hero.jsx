import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Welcome to Cognitix</h1>
          <p>Revolutionizing businesses with intelligent AI solutions</p>
          <a href="/contact" className="btn">Get Started</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;