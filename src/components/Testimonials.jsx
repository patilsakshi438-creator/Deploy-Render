import React from 'react';
import '../styles/Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'John Doe',
      position: 'CEO, TechCorp',
      content: 'Cognitix transformed our operations with their AI solutions. Highly recommended!',
      avatar: '👤'
    },
    {
      name: 'Jane Smith',
      position: 'CTO, InnovateInc',
      content: 'The machine learning models developed by Cognitix exceeded our expectations.',
      avatar: '👩'
    },
    {
      name: 'Mike Johnson',
      position: 'Director, DataFlow',
      content: 'Outstanding data analytics services. Our decision-making has never been better.',
      avatar: '👨'
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <p>"{testimonial.content}"</p>
              </div>
              <div className="testimonial-author">
                <div className="avatar">{testimonial.avatar}</div>
                <div>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;