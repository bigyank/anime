import React from 'react';
import { Link } from 'react-router-dom';

// Header component containing the logo and navigation links
function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          Anime Explorer
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header; 