import React from 'react';

const Contact = () => {
  return (
    <div className="container" style={{ padding: '80px 0' }}>
      <h1>Contact Us</h1>
      <p>Get in touch with our team to discuss your AI needs.</p>
      <form style={{ maxWidth: '500px', marginTop: '2rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" style={{ width: '100%', padding: '0.5rem' }} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" style={{ width: '100%', padding: '0.5rem' }} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="message">Message:</label>
          <textarea id="message" rows="5" style={{ width: '100%', padding: '0.5rem' }}></textarea>
        </div>
        <button type="submit" className="btn">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;