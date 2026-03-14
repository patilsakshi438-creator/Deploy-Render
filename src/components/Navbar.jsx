import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-brand">
          <Link to="/">Cognitix</Link>
        </div>
        <div className={`navbar-menu ${isOpen ? 'is-active' : ''}`}>
          <Link to="/" className="navbar-item" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" className="navbar-item" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/services" className="navbar-item" onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/careers" className="navbar-item" onClick={() => setIsOpen(false)}>Careers</Link>
          <Link to="/contact" className="navbar-item" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
        <div className="navbar-burger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;