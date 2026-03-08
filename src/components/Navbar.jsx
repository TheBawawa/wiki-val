import React from 'react';
import '../styles/Navbar.css';

const Navbar = ({ onNavigate, currentPage }) => {
  const handleNavigate = (e, page) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="nav-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="12" cy="12" r="4" fill="currentColor" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <h1 className="nav-title">WikiVal</h1>
      </div>
      <div className="nav-links">
        <a 
          href="#agents" 
          className={`nav-link ${currentPage === 'agents' ? 'active' : ''}`}
          onClick={(e) => handleNavigate(e, 'agents')}
        >
          Agents
        </a>
        <a 
          href="#maps" 
          className={`nav-link ${currentPage === 'maps' ? 'active' : ''}`}
          onClick={(e) => handleNavigate(e, 'maps')}
        >
          Maps
        </a>
        <a href="#guns" className="nav-link">Guns</a>
      </div>
    </nav>
  );
};

export default Navbar;
