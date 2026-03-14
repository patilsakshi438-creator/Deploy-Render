import React from 'react';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      title: 'AI Consulting',
      description: 'Expert guidance on implementing AI solutions tailored to your business needs.',
      icon: '🤖'
    },
    {
      title: 'Machine Learning',
      description: 'Develop and deploy custom ML models to automate processes and gain insights.',
      icon: '🧠'
    },
    {
      title: 'Data Analytics',
      description: 'Transform your data into actionable insights with advanced analytics tools.',
      icon: '📊'
    },
    {
      title: 'Automation',
      description: 'Streamline operations with intelligent automation solutions.',
      icon: '⚙️'
    }
  ];

  return (
    <section className="services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;